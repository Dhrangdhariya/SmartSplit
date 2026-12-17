// import { useState } from "react";
// import { formateCurrency } from "../utils/money";
// import { generateSettlements, markSettled } from "../api/endpoints";
//
// export default function SettlementsPanel({
//   groupId,
//   suggested,
//   persisted,
//   members,
//   onChanged,
// }) {
//   const [busy, setBusy] = useState(false);
//   const nameById = Object.fromEntries(
//     members.map((m) => [String(m.id), m.name]),
//   );
//
//   async function handleGenerate() {
//     setBusy(true);
//     try {
//       await generateSettlements(groupId);
//       onChanged();
//     } finally {
//       setBusy(false);
//     }
//   }
//
//   async function handleMarkSettled(id) {
//     setBusy(true);
//     try {
//       await markSettled(id);
//       onChanged();
//     } finally {
//       setBusy(false);
//     }
//   }
//
//   return (
//     <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
//       <div className="flex items-center justify-between">
//         <h2 className="text-lg font-semibold">Settle up</h2>
//         {suggested.length > 0 && (
//           <button
//             onClick={handleGenerate}
//             disabled={busy}
//             className="text-sm bg-indigo-600 text-white px-3 py-1.5 rounded disabled:opacity-50"
//           >
//             Save suggested settlements
//           </button>
//         )}
//       </div>
//
//       {suggested.length === 0 ? (
//         <p className="text-sm text-slate-500">No payments needed right now.</p>
//       ) : (
//         <div>
//           <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">
//             Suggested (minimum transactions)
//           </p>
//           <ul className="space-y-1">
//             {suggested.map((s, idx) => (
//               <li key={idx} className="text-sm">
//                 <span className="font-medium">
//                   {nameById[s.from] || s.from}
//                 </span>
//                 <span className="font-medium">{nameById[s.to] || s.to}</span>{" "}
//                 <span className="text-indigo-600">
//                   {formateCurrency(s.amount)}
//                 </span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//
//       {persisted.length > 0 && (
//         <div>
//           <p className="text-xs uppercase tracking-wide text-slate-400 mb-2 mt-3">
//             Pending / recorded
//           </p>
//           <ul className="space-y-2">
//             {persisted.map((s) => (
//               <li
//                 key={s.id}
//                 className="flex items-center justify-between text-sm"
//               >
//                 <span>
//                   <span className="font-medium">
//                     {nameById[s.from_user] || s.from_user}
//                   </span>{" "}
//                   →{" "}
//                   <span className="font-medium">
//                     {nameById[s.to_user] || s.to_user}
//                   </span>{" "}
//                   → {formateCurrency(Number(s.amount_cents))}
//                 </span>
//                 {s.settled ? (
//                   <span className="text-green-600 text-xs">Paid ✓</span>
//                 ) : (
//                   <button
//                     onClick={() => handleMarkSettled(s.id)}
//                     disabled={busy}
//                     className="text-xs border-slate-300 rounded px-2 py-1 hover:border-indigo-400 disabled:opacity-50"
//                   >
//                     Mark as paid
//                   </button>
//                 )}
//               </li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }

import { useState } from "react";
import { formatCurrency } from "../utils/money";
import { generateSettlements, markSettled } from "../api/endpoints";

export default function SettlementsPanel({
  groupId,
  suggested,
  persisted,
  members,
  onChanged,
}) {
  const [busy, setBusy] = useState(false);
  const nameById = Object.fromEntries(
    members.map((m) => [String(m.id), m.name]),
  );

  async function handleGenerate() {
    setBusy(true);
    try {
      await generateSettlements(groupId);
      onChanged();
    } finally {
      setBusy(false);
    }
  }

  async function handleMarkSettled(id) {
    setBusy(true);
    try {
      await markSettled(id);
      onChanged();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Settle up</h2>
        {suggested.length > 0 && (
          <button
            onClick={handleGenerate}
            disabled={busy}
            className="text-sm bg-indigo-600 text-white px-3 py-1.5 rounded disabled:opacity-50"
          >
            Save suggested settlements
          </button>
        )}
      </div>

      {suggested.length === 0 ? (
        <p className="text-sm text-slate-500">No payments needed right now.</p>
      ) : (
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">
            Suggested (minimum transactions)
          </p>
          <ul className="space-y-1">
            {suggested.map((s, idx) => (
              <li key={idx} className="text-sm">
                <span className="font-medium">
                  {nameById[s.from] || s.from}
                </span>{" "}
                pays{" "}
                <span className="font-medium">{nameById[s.to] || s.to}</span>{" "}
                <span className="text-indigo-600">
                  {formatCurrency(s.amount)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {persisted.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400 mb-2 mt-3">
            Pending / recorded
          </p>
          <ul className="space-y-2">
            {persisted.map((s) => (
              <li
                key={s.id}
                className="flex items-center justify-between text-sm"
              >
                <span>
                  <span className="font-medium">
                    {nameById[s.from_user] || s.from_user}
                  </span>{" "}
                  →{" "}
                  <span className="font-medium">
                    {nameById[s.to_user] || s.to_user}
                  </span>{" "}
                  {formatCurrency(Number(s.amount_cents))}
                </span>
                {s.settled ? (
                  <span className="text-green-600 text-xs">Paid ✓</span>
                ) : (
                  <button
                    onClick={() => handleMarkSettled(s.id)}
                    disabled={busy}
                    className="text-xs border border-slate-300 rounded px-2 py-1 hover:border-indigo-400 disabled:opacity-50"
                  >
                    Mark as paid
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
