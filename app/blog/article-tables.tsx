import type { ReactNode } from "react";

type Row = ReactNode[];

export function ArticleTable({ caption, columns, rows, total, prices = false }: {
  caption: string;
  columns: string[];
  rows: Row[];
  total?: Row;
  prices?: boolean;
}) {
  function cells(row: Row) {
    return (
      <>
        <th scope="row">{row[0]}</th>
        {row.slice(1).map((cell, index) => (
          <td key={columns[index + 1]} className={prices ? "text-right" : undefined}>{cell}</td>
        ))}
      </>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-ocean-line" tabIndex={0}>
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>{columns.map((label, index) => (
            <th scope="col" key={label} className={prices && index > 0 ? "text-right" : undefined}>{label}</th>
          ))}</tr>
        </thead>
        <tbody>{rows.map((row, index) => <tr key={index}>{cells(row)}</tr>)}</tbody>
        {total && <tfoot><tr>{cells(total)}</tr></tfoot>}
      </table>
    </div>
  );
}

export type Expense = { name: string; detail: string; amount: number };

export function rupiah(amount: number) {
  return `Rp${amount.toLocaleString("id-ID")}`;
}

export function sumExpenses(items: Expense[]) {
  return items.reduce((sum, item) => sum + item.amount, 0);
}

export function BudgetTable({ items, caption }: { items: Expense[]; caption: string }) {
  return (
    <ArticleTable
      caption={caption}
      prices
      columns={["Kebutuhan", "Estimasi biaya"]}
      rows={items.map(({ name, detail, amount }) => [
        <span key={name}>
          <strong className="block">{name}</strong>
          <span className="text-sm text-slate-600">{detail}</span>
        </span>,
        amount ? rupiah(amount) : "Gratis",
      ])}
      total={["Total estimasi", rupiah(sumExpenses(items))]}
    />
  );
}
