// import { useCallback, useEffect, useState } from "react";
// import { useParams, Link } from "react-router-dom";
// import {
//   addMember,
//   getBalances,
//   getExpensesForGroup,
//   getGroup,
//   getSettlements,
//   getSuggestedSettlements,
//   listUsers,
// } from "../api/endpoints";
// import AddExpenseForm from "../components/AddExpenseForm";
// import BalancesPanel from "../components/BalancesPanel";
// import SettlementsPanel from "../components/SettlementsPanel";
// import ExpenseList from "../components/ExpenseList";
//
// export default function GroupDetailsPage() {
//   const { groupId } = useParams();
//   const [group, setGroup] = useState(null);
//   const [balances, setBalances] = useState({});
//   const [suggested, setSuggested] = useState([]);
//   const [persisted, setPersisted] = useState([]);
//   const [expenses, setExpenses] = useState([]);
//   const [allUsers, setAllUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [addMemberId, setAddMemberId] = useState("");
//
//   const loadAll = useCallback(async () => {
//     const [g, bal, sug, settled, exp] = await Promise.all([
//       getGroup(groupId),
//       getBalances(groupId),
//       getSuggestedSettlements(groupId),
//       getSettlements(groupId),
//       getExpensesForGroup(groupId),
//     ]);
//     setGroup(g);
//     setBalances(bal);
//     setSuggested(sug.settlements || []);
//     setPersisted(settled);
//     setExpenses(exp);
//   }, [groupId]);
//
//   useEffect(() => {
//     setLoading(true);
//     Promise.all([loadAll(), listUsers().then(setAllUsers)]).finally(() =>
//       setLoading(false),
//     );
//   }, [loadAll]);
//
//   async function handleAddMember(e) {
//     e.preventDefault();
//     if (!addMemberId) return;
//     await addMember(groupId, Number(addMemberId));
//     setAddMemberId("");
//     loadAll();
//   }
//
//   if (loading || !group) return <p className="text-slate-500">Loading...</p>;
//
//   const members = group.members || [];
//   const nonMembers = allUsers.filter(
//     (u) => !members.some((m) => m.id === u.id),
//   );
//
//   return (
//     <div className="space-y-6">
//       <div>
//         <Link to="/" className="text-sm text-indigo-600 hover:underline">
//           ← All groups
//         </Link>
//         <h1 className="text-2xl font-semibold mt-1">{group.name}</h1>
//         <div className="flex flex-wrap items-center gap-2 mt-2 text-sm">
//           {members.map((m) => (
//             <span
//               key={m.id}
//               className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full"
//             >
//               {m.name}
//             </span>
//           ))}
//           {nonMembers.length > 0 && (
//             <form
//               onSubmit={handleAddMember}
//               className="flex items-center gap-1 ml-2"
//             >
//               <select
//                 className="border rounded px-2 py-0.5 text-xs"
//                 value={addMemberId}
//                 onChange={(e) => setAddMemberId(e.target.value)}
//               >
//                 <option value="">+ add member</option>
//                 {nonMembers.map((u) => (
//                   <option key={u.id} value={u.id}>
//                     {u.name}
//                   </option>
//                 ))}
//               </select>
//               {addMemberId && (
//                 <button
//                   type="submit"
//                   className="text-xs text-indigo-600 underline"
//                 >
//                   add
//                 </button>
//               )}
//             </form>
//           )}
//         </div>
//       </div>
//
//       <AddExpenseForm groupId={groupId} members={members} onAdded={loadAll} />
//
//       <div className="grid gap-6 md:grid-cols-2">
//         <BalancesPanel balances={balances} members={members} />
//         <SettlementsPanel
//           groupId={groupId}
//           suggested={suggested}
//           persisted={persisted}
//           members={members}
//           onChanged={loadAll}
//         />
//       </div>
//
//       <div>
//         <h2 className="text-lg font-semibold mb-3">Expense history</h2>
//         <ExpenseList expenses={expenses} members={members} />
//       </div>
//     </div>
//   );
// }

// Comment-----------------------

import { useCallback, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  getGroup,
  getBalances,
  getSuggestedSettlements,
  getSettlements,
  getExpensesForGroup,
  listUsers,
  addMember,
} from "../api/endpoints";
import AddExpenseForm from "../components/AddExpenseForm";
import BalancesPanel from "../components/BalancesPanel";
import SettlementsPanel from "../components/SettlementsPanel";
import ExpenseList from "../components/ExpenseList";

export default function GroupDetailPage() {
  const { groupId } = useParams();
  const [group, setGroup] = useState(null);
  const [balances, setBalances] = useState({});
  const [suggested, setSuggested] = useState([]);
  const [persisted, setPersisted] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addMemberId, setAddMemberId] = useState("");

  const loadAll = useCallback(async () => {
    const [g, bal, sug, settled, exp] = await Promise.all([
      getGroup(groupId),
      getBalances(groupId),
      getSuggestedSettlements(groupId),
      getSettlements(groupId),
      getExpensesForGroup(groupId),
    ]);
    setGroup(g);
    setBalances(bal);
    setSuggested(sug.settlements || []);
    setPersisted(settled);
    setExpenses(exp);
  }, [groupId]);

  useEffect(() => {
    setLoading(true);
    Promise.all([loadAll(), listUsers().then(setAllUsers)]).finally(() =>
      setLoading(false),
    );
  }, [loadAll]);

  async function handleAddMember(e) {
    e.preventDefault();
    if (!addMemberId) return;
    await addMember(groupId, Number(addMemberId));
    setAddMemberId("");
    loadAll();
  }

  if (loading || !group) return <p className="text-slate-500">Loading…</p>;

  const members = group.members || [];
  const nonMembers = allUsers.filter(
    (u) => !members.some((m) => m.id === u.id),
  );

  return (
    <div className="space-y-6">
      <div>
        <Link to="/" className="text-sm text-indigo-600 hover:underline">
          ← All groups
        </Link>
        <h1 className="text-2xl font-semibold mt-1">{group.name}</h1>
        <div className="flex flex-wrap items-center gap-2 mt-2 text-sm">
          {members.map((m) => (
            <span
              key={m.id}
              className="bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full"
            >
              {m.name}
            </span>
          ))}
          {nonMembers.length > 0 && (
            <form
              onSubmit={handleAddMember}
              className="flex items-center gap-1 ml-2"
            >
              <select
                className="border rounded px-2 py-0.5 text-xs"
                value={addMemberId}
                onChange={(e) => setAddMemberId(e.target.value)}
              >
                <option value="">+ add member</option>
                {nonMembers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
              {addMemberId && (
                <button
                  type="submit"
                  className="text-xs text-indigo-600 underline"
                >
                  add
                </button>
              )}
            </form>
          )}
        </div>
      </div>

      <AddExpenseForm groupId={groupId} members={members} onAdded={loadAll} />

      <div className="grid gap-6 md:grid-cols-2">
        <BalancesPanel balances={balances} members={members} />
        <SettlementsPanel
          groupId={groupId}
          suggested={suggested}
          persisted={persisted}
          members={members}
          onChanged={loadAll}
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-3">Expense history</h2>
        <ExpenseList expenses={expenses} members={members} />
      </div>
    </div>
  );
}
