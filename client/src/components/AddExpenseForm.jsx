// import { useState } from "react";
// import { createExpense } from "../api/endpoints";
// import { dollarsToCents } from "../utils/money";
// import { useCurrentUser } from "../context/CurrentUserContext";
//
// export default function AddExpenseForm({ groupId, members, onAdded }) {
//   const { currentUser } = useCurrentUser();
//   const [description, setDescription] = useState("");
//   const [amount, setAmount] = useState("");
//   const [paidBy, setPaidBy] = useState("");
//   const [splitMode, setSplitMode] = useState("equal");
//   const [participantIds, setParticipantIds] = useState(
//     members.map((m) => m.id),
//   );
//   const [customAmounts, setCustomAmounts] = useState({});
//
//   const [error, setError] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//
//   function toggleParticipant(id) {
//     setParticipantIds((prev) =>
//       prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
//     );
//   }
//
//   async function handleSubmit(e) {
//     e.preventDefault();
//     setError("");
//
//     const amountCents = dollarsToCents(amount);
//     if (!amountCents || amountCents <= 0) {
//       setError("Enter a valid amount");
//       return;
//     }
//     if (!paidBy) {
//       settError("Select who paid");
//       return;
//     }
//
//     let payload = {
//       groupId,
//       paidBy,
//       amountCents,
//       description,
//     };
//
//     if (splitMode === "equal") {
//       if (participantIds.length === 0) {
//         setError("Select at least one participant");
//         return;
//       }
//       payload.splitEqually = true;
//       payload.participantIds = participantIds;
//     } else {
//       const splits = Object.entries(customAmounts)
//         .filter(([, v]) => v && parseFloat(v) > 0)
//         .map(([userId, v]) => ({
//           userId: Number(userId),
//           amountOwed: dollarsToCents(v),
//         }));
//
//       const sum = splits.reduce((s, x) => s + x.amountOwed, 0);
//       if (sum !== amountCents) {
//         setError(
//           `Custom splits must add up to $${amount} (currently $${(sum / 100).toFixed(2)})`,
//         );
//         return;
//       }
//       payload.splits = splits;
//     }
//
//     setSubmitting(true);
//     try {
//       await createExpense(payload);
//       setDescription("");
//       setAmount("");
//       setCustomAmounts({});
//       onAdded();
//     } catch (err) {
//       setError(err.response?.data?.error || "Failed to add expenses");
//     } finally {
//       setSubmitting(false);
//     }
//   }
//
//   return (
//     <form
//       onSubmit={handleSubmit()}
//       className="bg-white border border-slate-200 rounded-lg space-y-3"
//     >
//       <h2 className="text-lg font-semibold">Add expense</h2>
//
//       <input
//         className="border rounded px-3 py-2 w-full"
//         placeholder="What was it for?"
//         value={description}
//         onChange={(e) => setDescription(e.target.value)}
//         required
//       />
//       <div className="flex gap-3">
//         <input
//           className="border rounded px-3 py-2 flex-1"
//           placeholder="Amount ($)"
//           type="number"
//           step="0.01"
//           min="0.01"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//           required
//         />
//         <select
//           className="border rounded px-3 py-2 flex-1"
//           value={paidBy}
//           onChange={(e) => setPaidBy(Number(e.target.value))}
//         >
//           <option value="" disabled>
//             Who paid?
//           </option>
//           {members.map((m) => (
//             <option key={m.id} value={m.id}>
//               {m.name}
//             </option>
//           ))}
//         </select>
//       </div>
//
//       <div className="flex gap-4 text-sm">
//         <label className="flex items-center gap-1">
//           <input
//             type="radio"
//             checked={splitMode === "equal"}
//             onChange={() => setSplitMode("equal")}
//           />
//           Split equally
//         </label>
//         <label className="flex items-center gap-1">
//           <input
//             type="radio"
//             checked={splitMode === "custom"}
//             onChange={() => setSplitMode("custom")}
//           />
//           Custom amounts
//         </label>
//       </div>
//
//       {splitMode === "equal" ? (
//         <div className="flex flex-wrap gap-2">
//           {members.map((m) => (
//             <label
//               key={m.id}
//               className={`px-3 py-1 rounded-full border text-sm cursor-pointer ${participantIds.includes(m.id) ? "bg-indigo-600 text-white border-indigo-600" : "bg-slate-300 text-slate-600"}`}
//             >
//               <input
//                 type="checkbox"
//                 className="hidden"
//                 checked={participantIds.includes(m.id)}
//                 onChange={() => toggleParticipant(m.id)}
//               />
//               {m.name}
//             </label>
//           ))}
//         </div>
//       ) : (
//         <div className="space-y-2">
//           {members.map((m) => (
//             <div key={m.id} className="flex items-center gap-2 text-sm">
//               <span className="w-24">{m.name}</span>
//               <input
//                 type="number"
//                 step="0.01"
//                 min="0"
//                 placeholder="0.00"
//                 className="border rounded px-2 py-1 w-28"
//                 value={customAmounts[m.id] || ""}
//                 onChange={(e) =>
//                   setCustomAmounts((prev) => ({
//                     ...prev,
//                     [m.id]: e.target.value,
//                   }))
//                 }
//               />
//             </div>
//           ))}
//         </div>
//       )}
//
//       {error && <p className="text-red-600 text-sm">{error}</p>}
//
//       <button
//         type="submit"
//         disabled={submitting}
//         className="bg-indigo-600 text-white px-4 py-2 rounded font-medium disabled:opacity-50"
//       >
//         {submitting ? "Adding..." : "Add expense"}
//       </button>
//     </form>
//   );
// }

import { useState } from "react";
import { createExpense } from "../api/endpoints";
import { dollarsToCents } from "../utils/money";
import { useCurrentUser } from "../context/CurrentUserContext";

export default function AddExpenseForm({ groupId, members, onAdded }) {
  const { currentUser } = useCurrentUser();
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState(currentUser?.id || "");
  const [splitMode, setSplitMode] = useState("equal"); // 'equal' | 'custom'
  const [participantIds, setParticipantIds] = useState(
    members.map((m) => m.id),
  );
  const [customAmounts, setCustomAmounts] = useState({}); // userId -> dollar string
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function toggleParticipant(id) {
    setParticipantIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const amountCents = dollarsToCents(amount);
    if (!amountCents || amountCents <= 0) {
      setError("Enter a valid amount");
      return;
    }
    if (!paidBy) {
      setError("Select who paid");
      return;
    }

    let payload = {
      groupId,
      paidBy,
      amountCents,
      description,
    };

    if (splitMode === "equal") {
      if (participantIds.length === 0) {
        setError("Select at least one participant");
        return;
      }
      payload.splitEqually = true;
      payload.participantIds = participantIds;
    } else {
      const splits = Object.entries(customAmounts)
        .filter(([, v]) => v && parseFloat(v) > 0)
        .map(([userId, v]) => ({
          userId: Number(userId),
          amountOwed: dollarsToCents(v),
        }));

      const sum = splits.reduce((s, x) => s + x.amountOwed, 0);
      if (sum !== amountCents) {
        setError(
          `Custom splits must add up to $${amount} (currently $${(sum / 100).toFixed(2)})`,
        );
        return;
      }
      payload.splits = splits;
    }

    setSubmitting(true);
    try {
      await createExpense(payload);
      setDescription("");
      setAmount("");
      setCustomAmounts({});
      onAdded();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to add expense");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-lg p-5 space-y-3"
    >
      <h2 className="text-lg font-semibold">Add expense</h2>

      <input
        className="border rounded px-3 py-2 w-full"
        placeholder="What was it for?"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <div className="flex gap-3">
        <input
          className="border rounded px-3 py-2 flex-1"
          placeholder="Amount ($)"
          type="number"
          step="0.01"
          min="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <select
          className="border rounded px-3 py-2 flex-1"
          value={paidBy}
          onChange={(e) => setPaidBy(Number(e.target.value))}
        >
          <option value="" disabled>
            Who paid?
          </option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-4 text-sm">
        <label className="flex items-center gap-1">
          <input
            type="radio"
            checked={splitMode === "equal"}
            onChange={() => setSplitMode("equal")}
          />
          Split equally
        </label>
        <label className="flex items-center gap-1">
          <input
            type="radio"
            checked={splitMode === "custom"}
            onChange={() => setSplitMode("custom")}
          />
          Custom amounts
        </label>
      </div>

      {splitMode === "equal" ? (
        <div className="flex flex-wrap gap-2">
          {members.map((m) => (
            <label
              key={m.id}
              className={`px-3 py-1 rounded-full border text-sm cursor-pointer ${
                participantIds.includes(m.id)
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "border-slate-300 text-slate-600"
              }`}
            >
              <input
                type="checkbox"
                className="hidden"
                checked={participantIds.includes(m.id)}
                onChange={() => toggleParticipant(m.id)}
              />
              {m.name}
            </label>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {members.map((m) => (
            <div key={m.id} className="flex items-center gap-2 text-sm">
              <span className="w-24">{m.name}</span>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                className="border rounded px-2 py-1 w-28"
                value={customAmounts[m.id] || ""}
                onChange={(e) =>
                  setCustomAmounts((prev) => ({
                    ...prev,
                    [m.id]: e.target.value,
                  }))
                }
              />
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="bg-indigo-600 text-white px-4 py-2 rounded font-medium disabled:opacity-50"
      >
        {submitting ? "Adding…" : "Add expense"}
      </button>
    </form>
  );
}
