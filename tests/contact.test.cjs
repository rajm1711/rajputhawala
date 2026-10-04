const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
function load(file, requireFn = require) {
  const source = fs.readFileSync(file, "utf8");
  const js = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  }).outputText;
  const module = { exports: {} };
  new Function("require", "module", "exports", js)(
    requireFn,
    module,
    module.exports,
  );
  return module.exports;
}
const lib = load("src/lib/contact.ts");
const valid = {
  name: "Test Person",
  email: "test@example.com",
  message: "A new website for my business.",
  budget: "",
  inquiryType: "Freelance project",
};
test("validates both freelance and job inquiries without requiring a budget", () => {
  assert.equal(lib.validateInquiry(valid).inquiry.budget, "Let’s discuss");
  assert.equal(
    lib.validateInquiry({ ...valid, inquiryType: "Job opportunity" }).inquiry
      .budget,
    "Not applicable",
  );
});
test("rejects malformed payloads, header injection, excessive lengths and invalid choices", () => {
  for (const body of [
    null,
    [],
    { ...valid, name: "A\r\nB" },
    { ...valid, email: "bad@example.com\r\nBcc:x@example.com" },
    { ...valid, message: "a".repeat(5001) },
    { ...valid, message: "short" },
    { ...valid, inquiryType: "unexpected" },
    { ...valid, budget: { html: "<b>x</b>" } },
  ])
    assert.ok(lib.validateInquiry(body).error);
});
test("submitted markup is escaped in email HTML but preserved in plain text", () => {
  const inquiry = lib.validateInquiry({
    ...valid,
    name: "<b>Sender</b>",
    message: '<img src="x" onerror="alert(1)"> & example',
  }).inquiry;
  const email = lib.inquiryEmail(inquiry);
  assert.ok(!email.html.includes("<img"));
  assert.ok(!email.html.includes("<b>Sender"));
  assert.ok(email.html.includes("&lt;img"));
  assert.ok(email.html.includes("&amp;"));
  assert.ok(email.text.includes("<img"));
});
test("route rejects invalid requests and confirms success only after mocked delivery", async () => {
  let sent = 0,
    fail = false;
  const route = load("src/app/api/contact/route.ts", (name) => {
    if (name === "@/lib/contact") return lib;
    if (name === "next/server")
      return {
        NextResponse: {
          json: (body, init) =>
            new Response(JSON.stringify(body), {
              ...init,
              headers: { "Content-Type": "application/json", ...init?.headers },
            }),
        },
      };
    if (name === "nodemailer")
      return {
        createTransport: () => ({
          sendMail: async () => {
            if (fail) throw new Error("secret provider message");
            sent++;
          },
          close: () => {},
        }),
      };
    return require(name);
  });
  const oldUser = process.env.SMTP_USER,
    oldPass = process.env.SMTP_PASS;
  process.env.SMTP_USER = "fake@example.com";
  process.env.SMTP_PASS = "fake-test-only";
  let requestId = 0;
  const request = (body, extra = {}) =>
    new Request("https://portfolio.test/api/contact", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": String(++requestId),
        ...extra,
      },
      body: typeof body === "string" ? body : JSON.stringify(body),
    });
  try {
    assert.equal((await route.POST(request("not json"))).status, 400);
    assert.equal(
      (await route.POST(request(valid, { origin: "https://other.test" })))
        .status,
      403,
    );
    assert.equal(
      (await route.POST(request({ ...valid, message: "short" }))).status,
      400,
    );
    assert.equal((await route.POST(request("a".repeat(25000)))).status, 413);
    assert.equal(
      (await route.POST(request({ ...valid, website: "spam.test" }))).status,
      200,
    );
    assert.equal(sent, 0);
    const result = await route.POST(request(valid));
    assert.equal(result.status, 200);
    assert.equal((await result.json()).success, true);
    assert.equal(sent, 1);
    fail = true;
    const failure = await route.POST(request(valid));
    assert.equal(failure.status, 500);
    assert.ok(!(await failure.text()).includes("secret provider message"));
    for (let i = 0; i < 5; i++)
      await route.POST(request({}, { "x-forwarded-for": "limited" }));
    const limited = await route.POST(
      request(valid, { "x-forwarded-for": "limited" }),
    );
    assert.equal(limited.status, 429);
    assert.ok(limited.headers.get("Retry-After"));
  } finally {
    if (oldUser === undefined) delete process.env.SMTP_USER;
    else process.env.SMTP_USER = oldUser;
    if (oldPass === undefined) delete process.env.SMTP_PASS;
    else process.env.SMTP_PASS = oldPass;
  }
});
