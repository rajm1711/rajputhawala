const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const source = fs.readFileSync("src/components/ArticleBody.tsx", "utf8");
const compiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.ReactJSX,
    esModuleInterop: true,
  },
}).outputText;
const loaded = { exports: {} };
new Function("require", "module", "exports", compiled)(
  require,
  loaded,
  loaded.exports,
);
const render = (content) =>
  renderToStaticMarkup(
    React.createElement(loaded.exports.default, { content }),
  );

test("article headings do not swallow following paragraphs; lists and comparison tables render semantically", () => {
  const html = render(
    "### A heading\nA paragraph with **emphasis**.\n\n- First\n- Second\n\n| Tool | Use |\n| :--- | :--- |\n| React | UI |",
  );
  assert.ok(html.includes("<h2>A heading</h2>"));
  assert.ok(
    html.includes("<p>A paragraph with <strong>emphasis</strong>.</p>"),
  );
  assert.ok(html.includes("<ul><li>First</li><li>Second</li></ul>"));
  assert.ok(html.includes('<th scope="col">Tool</th>'));
  assert.ok(html.includes("<td>React</td>"));
});

test("code and raw HTML are displayed as text, never executable markup", () => {
  const html = render(
    "```html\n<script>alert(1)</script>\n```\n\n<img src=x onerror=alert(1)>",
  );
  assert.ok(html.includes("<pre><code>&lt;script&gt;"));
  assert.ok(!html.includes("<script>"));
  assert.ok(!html.includes("<img"));
});
