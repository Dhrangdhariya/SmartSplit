// import { formateCurrency } from "../utils/money";
//
// export default function ExpenseList({ expenses, members }) {
//   const nameById = Object.fromEntries(members.map((m) => [m.id, m.name]));
//
//   if (expenses.length === 0) {
//     return <p className="text-slate-500 text-sm">No expenses logged yet.</p>;
//   }
//
//   return (
//     <ul className="space-y-2">
//       {expenses.map((e) => (
//         <li
//           key={e.id}
//           className="bg-white border border-slate-200 rounded-lg px-4 py-3 flex items-center justify-between text-sm"
//         >
//           <div>
//             <p className="font-medium">{e.description || "Expense"}</p>
//             <p className="text-slate-400 text-xs">
//               Paid by {nameById[e.paid_by] || e.paid_by} ·{" "}
//               {new Date(e.create_at).toLocaleDateString()}
//             </p>
//           </div>
//           <span className="font-medium">
//             {formateCurrency(Number(e.amount_cents))}
//           </span>
//         </li>
//       ))}
//     </ul>
//   );
// }

import { formatCurrency } from "../utils/money";

export default function ExpenseList({ expenses, members }) {
  const nameById = Object.fromEntries(members.map((m) => [m.id, m.name]));

  if (expenses.length === 0) {
    return <p className="text-slate-500 text-sm">No expenses logged yet.</p>;
  }

  return (
    <ul className="space-y-2">
      {expenses.map((e) => (
        <li
          key={e.id}
          className="bg-white border border-slate-200 rounded-lg px-4 py-3 flex items-center justify-between text-sm"
        >
          <div>
            <p className="font-medium">{e.description || "Expense"}</p>
            <p className="text-slate-400 text-xs">
              Paid by {nameById[e.paid_by] || e.paid_by} ·{" "}
              {new Date(e.created_at).toLocaleDateString()}
            </p>
          </div>
          <span className="font-medium">
            {formatCurrency(Number(e.amount_cents))}
          </span>
        </li>
      ))}
    </ul>
  );
}
