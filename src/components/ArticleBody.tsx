import { Fragment, ReactNode } from "react";
function inline(text: string): ReactNode[] {
  return text
    .split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g)
    .map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**"))
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      if (part.startsWith("`") && part.endsWith("`"))
        return <code key={i}>{part.slice(1, -1)}</code>;
      const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
      return link ? (
        <a key={i} href={link[2]} target="_blank" rel="noreferrer">
          {link[1]}
        </a>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      );
    });
}
export default function ArticleBody({ content }: { content: string }) {
  const lines = content.trim().split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index++;
      continue;
    }
    if (line.startsWith("```")) {
      const code: string[] = [];
      index++;
      while (index < lines.length && !lines[index].trim().startsWith("```"))
        code.push(lines[index++]);
      index++;
      blocks.push(
        <pre key={index}>
          <code>{code.join("\n")}</code>
        </pre>,
      );
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      blocks.push(
        heading[1].length >= 4 ? (
          <h3 key={index}>{inline(heading[2])}</h3>
        ) : (
          <h2 key={index}>{inline(heading[2])}</h2>
        ),
      );
      index++;
      continue;
    }
    if (/^---+$/.test(line)) {
      blocks.push(<hr key={index} />);
      index++;
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        const cells = lines[index++]
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => c.trim());
        if (!cells.every((c) => /^:?-+:?$/.test(c))) rows.push(cells);
      }
      blocks.push(
        <div
          className="article-table"
          key={index}
          tabIndex={0}
          role="region"
          aria-label="Comparison table"
        >
          <table>
            <thead>
              <tr>
                {rows[0]?.map((cell, i) => (
                  <th key={i} scope="col">
                    {inline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(1).map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{inline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }
    if (/^(- |\d+\. )/.test(line)) {
      const ordered = /^\d/.test(line);
      const items: string[] = [];
      while (index < lines.length && /^(- |\d+\. )/.test(lines[index].trim()))
        items.push(lines[index++].trim().replace(/^(- |\d+\. )/, ""));
      const children = items.map((item, i) => <li key={i}>{inline(item)}</li>);
      blocks.push(
        ordered ? (
          <ol key={index}>{children}</ol>
        ) : (
          <ul key={index}>{children}</ul>
        ),
      );
      continue;
    }
    const paragraph: string[] = [];
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^(#{1,4} |\`\`\`|\||- |\d+\. )/.test(lines[index].trim())
    )
      paragraph.push(lines[index++]);
    blocks.push(<p key={index}>{inline(paragraph.join(" "))}</p>);
  }
  return <div className="article-body">{blocks}</div>;
}
