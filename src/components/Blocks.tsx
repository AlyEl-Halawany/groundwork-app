import type { Block } from "../content/types";
import { BoundaryLab, CostLab, GradientLab, LrLab, ModelLab } from "./Labs";
import { Figure } from "./Diagrams";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "lead":
      return <p className="lead">{block.text}</p>;
    case "p":
      return <p>{block.text}</p>;
    case "h":
      return <h2 className="h">{block.text}</h2>;
    case "formula":
      return (
        <figure className="formula">
          <code>{block.text}</code>
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
    case "list":
      return (
        <ul className="list">
          {block.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="steps">
          {block.items.map((it, i) => (
            <li key={i}>
              <span className="step-label">{it.label}</span>
              <span>{it.text}</span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                {block.head.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) => (
                    <td key={j} data-label={block.head[j] ?? ""}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "example":
      return (
        <aside className="example">
          <div className="example-title">{block.title}</div>
          <ol>
            {block.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          {block.result ? <p className="example-result">{block.result}</p> : null}
        </aside>
      );
    case "caveat":
      return (
        <aside className="caveat">
          <div className="caveat-title">{block.title}</div>
          <p>{block.text}</p>
        </aside>
      );
    case "analogy":
      return (
        <aside className="analogy">
          <span className="analogy-label">Like this</span>
          <p>{block.text}</p>
        </aside>
      );
    case "figure":
      return <Figure name={block.fig} caption={block.caption} />;
    case "code":
      return (
        <details className="codeblock">
          <summary>{block.title}</summary>
          <pre>
            <code>{block.text}</code>
          </pre>
        </details>
      );
    case "note":
      return <p className="note">{block.text}</p>;
    case "lab":
      if (block.lab === "model") return <ModelLab />;
      if (block.lab === "cost") return <CostLab />;
      if (block.lab === "lr") return <LrLab />;
      if (block.lab === "boundary") return <BoundaryLab />;
      return <GradientLab />;
    default:
      return null;
  }
}
