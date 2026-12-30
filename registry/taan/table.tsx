import type { ReactNode } from "react";

export type Column<Row> = {
  key: string;
  label: string;
  cell: (row: Row) => ReactNode;
  /** Lines numbers up on the right. */
  number?: boolean;
};

/** The first column names the row. On a phone each row stacks, with its column names beside the values. */
export function Table<Row>({ caption, columns, rows, rowKey, empty = "Nothing here yet" }: {
  caption: string; columns: Column<Row>[]; rows: Row[]; rowKey: (row: Row) => string; empty?: ReactNode;
}) {
  return (
    <div className="t-table-wrap" role="region" aria-label={caption} tabIndex={0}>
      <table className="t-table" role="table">
        <caption>{caption}</caption>
        <thead role="rowgroup"><tr role="row">{columns.map((c) => <th key={c.key} role="columnheader" scope="col" data-num={c.number || undefined}>{c.label}</th>)}</tr></thead>
        <tbody role="rowgroup">
          {rows.length === 0 && <tr role="row"><td role="cell" colSpan={columns.length}>{empty}</td></tr>}
          {rows.map((row) => (
            <tr role="row" key={rowKey(row)}>
              {columns.map((c, i) => i === 0
                ? <th key={c.key} role="rowheader" scope="row">{c.cell(row)}</th>
                : <td key={c.key} role="cell" data-label={c.label} data-num={c.number || undefined}>{c.cell(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
