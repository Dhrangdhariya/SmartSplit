// import { formateCurrency } from "../utils/money";
//
// export default function BalancesPanel({ balances, members }) {
//   const nameById = Object.formEntries(
//     members.map((m) => [String(m.id), m.name]),
//   );
//   const entries = Object.entries(balances).filter(([, amount]) => amount !== 0);
//
//   if (entries.length === 0) {
//     return (
//       <div className="bg-white border border-slate-200 rounded-lg p-5">
//         <h2 className="text-lg font-semibold mb-2">Balances</h2>
//         <p className="text=green-600 text-sm">Everyone is settled up 🎉</p>
//       </div>
//     );
//   }
//
//   return (
//     <div className="bg-white border border-slate-200 rounded-lg p-5">
//       <h2 className="text-lg font-semibold mb-3">Balances</h2>
//       <ul className="space-y-2">
//         {entries.map(([userId, amount]) => (
//           <li key={userId} className="flex justify-between text-sm">
//             <span>{nameById[userId] || `User ${userId}`}</span>
//             <span className={amount > 0 ? "text-green-600" : "text-red-600"}>
//               {amount > 0
//                 ? `is owed ${formateCurrecy(amount)}`
//                 : `owed ${formateCurrency(Math.abs(amount))}`}
//             </span>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

import { formatCurrency } from "../utils/money";

export default function BalancesPanel({ balances, members }) {
  const nameById = Object.fromEntries(
    members.map((m) => [String(m.id), m.name]),
  );
  const entries = Object.entries(balances).filter(([, amount]) => amount !== 0);

  if (entries.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <h2 className="text-lg font-semibold mb-2">Balances</h2>
        <p className="text-green-600 text-sm">Everyone is settled up 🎉</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-5">
      <h2 className="text-lg font-semibold mb-3">Balances</h2>
      <ul className="space-y-2">
        {entries.map(([userId, amount]) => (
          <li key={userId} className="flex justify-between text-sm">
            <span>{nameById[userId] || `User ${userId}`}</span>
            <span className={amount > 0 ? "text-green-600" : "text-red-600"}>
              {amount > 0
                ? `is owed ${formatCurrency(amount)}`
                : `owes ${formatCurrency(Math.abs(amount))}`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
