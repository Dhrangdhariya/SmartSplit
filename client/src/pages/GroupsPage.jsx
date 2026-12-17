// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { listGroups, createGroup, listUsers } from "../api/endpoints";
// import { useCurrentUser } from "../context/CurrentUserContext";
//
// export default function GroupsPage() {
//   const { currentUser } = useCurrentUser();
//   const [groups, setGrousp] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [name, setName] = useState();
//   const [memberIds, setMemberIds] = useState([]);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(true);
//
//   useEffect(() => {
//     Promise.all([listGroups(), listUsers()])
//       .then(([g, u]) => {
//         setGroups(g);
//         setUsers(u);
//       })
//       .finally(() => setLoading(false));
//   }, []);
//
//   function toggleMember(id) {
//     setMemberIds((prev) =>
//       prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id],
//     );
//   }
//
//   async function handleCreate(e) {
//     e.preventDefault();
//     setError("");
//     if (!currentUser) {
//       setError("Pick hwo you are first (top right).");
//       return;
//     }
//
//     try {
//       const group = await createGroup({
//         name,
//         createBy: currentUser.id,
//         memberIds,
//       });
//       setGroups((prev) => [group, ...prev]);
//       setName("");
//       setMemberIds([]);
//     } catch (err) {
//       setError(err.response?.data?.error || "Failed to create group");
//     }
//   }
//
//   if (loading) return <p className="text-slate-500">Loading...</p>;
//
//   return (
//     <div className="space-y-8">
//       <section className="bg-white border border-slate-200 rounded-lg p-5">
//         <h2 className="text-lg font-semibold mb-3"> Create a group</h2>
//         <form onSubmit={handleCreate} className="space-y-3">
//           <input
//             className="border rounded px-3 py-2 w-full"
//             placeholder="Group name (e.g. Goa Trip)"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//           <div>
//             <p className="text-sm text-slate-500 mb-1">
//               Add members (you're included automatically)
//             </p>
//             <div className="flex flex-wrap gap-2">
//               {users.map((u) => (
//                 <label
//                   key={u.id}
//                   className={`px-3 py-1 rounded-full border text-sm cursor-pointer ${memberIds.includes(u.id) ? "bg-indigo-600 text-white border-indigo-600" : "border-slate-300 text-shadow-slate-600"}`}
//                 >
//                   <input
//                     type="checkbox"
//                     className="hidden"
//                     checked={memberIds.includes(u.id)}
//                     onChange={() => toggleMember(u.id)}
//                   />
//                   {u.name}
//                 </label>
//               ))}
//             </div>
//           </div>
//           {error && <p className="text-red-600 text-sm"> {error}</p>}
//           <button
//             type="submit"
//             className="bg-indigo-600 text-white px-4 py-2 rounded font-medium"
//           >
//             Create group
//           </button>
//         </form>
//       </section>
//
//       <section>
//         <h2 className="text-lg font-semibold mb-3">Your groups</h2>
//         {groups.length === 0 ? (
//           <p className="text-slate-500">No groups yet -- create oe above.</p>
//         ) : (
//           <ul className="space-y-2">
//             {groups.map((g) => (
//               <li key={g.id}>
//                 <Link
//                   to={`/groups/${g.id}`}
//                   className="block bg-white border border-slate-200 rounded-lg px-4 py-3 hover:border-indigo-400 transition"
//                 >
//                   <span className="font-medium">{g.name}</span>
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         )}
//       </section>
//     </div>
//   );
// }

// Comment-------------

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listGroups, createGroup, listUsers } from "../api/endpoints";
import { useCurrentUser } from "../context/CurrentUserContext";

export default function GroupsPage() {
  const { currentUser } = useCurrentUser();
  const [groups, setGroups] = useState([]);
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [memberIds, setMemberIds] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([listGroups(), listUsers()])
      .then(([g, u]) => {
        setGroups(g);
        setUsers(u);
      })
      .finally(() => setLoading(false));
  }, []);

  function toggleMember(id) {
    setMemberIds((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id],
    );
  }

  async function handleCreate(e) {
    e.preventDefault();
    setError("");

    const createdBy = currentUser?.id;
    if (!createdBy) {
      setError(
        'No user selected -- pick or create "who you are" in the top-right corner first.',
      );
      return;
    }
    if (!name.trim()) {
      setError("Group name is required.");
      return;
    }

    setSubmitting(true);
    try {
      const group = await createGroup({
        name: name.trim(),
        createdBy,
        memberIds,
      });
      setGroups((prev) => [group, ...prev]);
      setName("");
      setMemberIds([]);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create group");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <p className="text-slate-500">Loading…</p>;

  return (
    <div className="space-y-8">
      <section className="bg-white border border-slate-200 rounded-lg p-5">
        <h2 className="text-lg font-semibold mb-3">Create a group</h2>

        {!currentUser && (
          <p className="text-sm bg-amber-50 border border-amber-200 text-amber-700 rounded px-3 py-2 mb-3">
            Select or create "who you are" in the top-right corner before
            creating a group.
          </p>
        )}

        <form onSubmit={handleCreate} className="space-y-3">
          <input
            className="border rounded px-3 py-2 w-full disabled:bg-slate-100"
            placeholder="Group name (e.g. Goa Trip)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={!currentUser}
            required
          />
          <div>
            <p className="text-sm text-slate-500 mb-1">
              Add members (you're included automatically)
            </p>
            <div className="flex flex-wrap gap-2">
              {users.map((u) => (
                <label
                  key={u.id}
                  className={`px-3 py-1 rounded-full border text-sm cursor-pointer ${
                    memberIds.includes(u.id)
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "border-slate-300 text-slate-600"
                  } ${!currentUser ? "opacity-50 pointer-events-none" : ""}`}
                >
                  <input
                    type="checkbox"
                    className="hidden"
                    checked={memberIds.includes(u.id)}
                    onChange={() => toggleMember(u.id)}
                  />
                  {u.name}
                </label>
              ))}
            </div>
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={!currentUser || submitting}
            className="bg-indigo-600 text-white px-4 py-2 rounded font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "Creating…" : "Create group"}
          </button>
        </form>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-3">Your groups</h2>
        {groups.length === 0 ? (
          <p className="text-slate-500">No groups yet — create one above.</p>
        ) : (
          <ul className="space-y-2">
            {groups.map((g) => (
              <li key={g.id}>
                <Link
                  to={`/groups/${g.id}`}
                  className="block bg-white border border-slate-200 rounded-lg px-4 py-3 hover:border-indigo-400 transition"
                >
                  <span className="font-medium">{g.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
