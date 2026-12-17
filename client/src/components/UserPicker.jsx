// import { useEffect, useState } from "react";
// import { listUsers, createUser } from "../api/endpoints";
// import { useCurrentUser } from "../context/CurrentUserContext";
//
// export default function UserPicker() {
//   const { currentUser, setCurrentUser } = useCurrentUser();
//   const [users, setUsers] = useState([]);
//   const [showNewUserForm, setShowNewUserForm] = useState(false);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [error, setError] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//
//   useEffect(() => {
//     listUsers()
//       .then(setUsers)
//       .catch(() => {});
//   }, []);
//
//   async function handleCreate(e) {
//     e.preventDefault();
//     setError("");
//     if (!name.trim()) {
//         setError('Name is required');
//         return;
//     }
//     setSubmitting(true);
//     try {
//       const user = await createUser({ name: name.trim(), email: email.trim() || undefined });
//       setUsers((prev) => [...prev, user]);
//       setCurrentUser(user);
//       setShowNewUserForm(false);
//       setName("");
//       setEmail("");
//     } catch (err) {
//       setError(err.response?.data?.error || "Failed to create user");
//     } finally {
//       setSubmitting(false);
//     }
//   }
//
//   if (currentUser) {
//     return (
//       <div className="flex items-center gap-2 text-sm">
//         <span className="text-slate-500">Acting as</span>
//         <span className="font-medium text-slate-800">{currentUser.name}</span>
//         <button
//           onClick={() => setCurrentUser(null)}
//           className="text-slate-400 hover:text-slate-600 underline"
//         >
//           switch
//         </button>
//       </div>
//     );
//   }
//
//   return (
//     <div className="flex items-center gap-2">
//       {!showNewUserForm ? (
//         <>
//           <select
//             className="border rounded px-2 py-1 text-sm"
//             defaultValue=""
//             onChange={(e) => {
//               const user = users.find((u) => String(u.id) === e.target.value);
//               if (user) setCurrentUser(user);
//             }}
//           >
//             <option value="" disabled>
//               Select who you are...
//             </option>
//             {users.map((u) => (
//               <option key={u.id} value={u.id}>
//                 {u.name}
//               </option>
//             ))}
//           </select>
//           <button
//             onClick={() => setShowNewUserForm(true)}
//             className="text-sm text-indigo-600 hover:underline"
//           >
//             + new user
//           </button>
//         </>
//       ) : (
//         <form onSubmit={handleCreate} className="flex items-center gap-2">
//           <input
//             placeholder="Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border rounded px-2 py-1 text-sm w-28"
//             required
//           />
//           <button
//             type="submit"
//             className="text-sm bg-indigo-600 text-white px-3 py-1 rounded"
//           >
//             create
//           </button>
//           <button
//             type="button"
//             onClick={() => setShowNewUserForm(false)}
//             className="text-sm text-slate-400"
//           >
//             cancel
//           </button>
//         </form>
//       )}
//       {error && <span className="text-red-600 text-sm">{error}</span>}
//     </div>
//   );
// }

// comment--------------
import { useEffect, useState } from "react";
import { listUsers, createUser } from "../api/endpoints";
import { useCurrentUser } from "../context/CurrentUserContext";

export default function UserPicker() {
  const { currentUser, setCurrentUser } = useCurrentUser();
  const [users, setUsers] = useState([]);
  const [showNewUserForm, setShowNewUserForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    listUsers()
      .then(setUsers)
      .catch(() => {});
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    setSubmitting(true);
    try {
      const user = await createUser({
        name: name.trim(),
        email: email.trim() || undefined,
      });
      setUsers((prev) => [...prev, user]);
      setCurrentUser(user);
      setShowNewUserForm(false);
      setName("");
      setEmail("");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create user");
    } finally {
      setSubmitting(false);
    }
  }

  if (currentUser) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-500">Acting as</span>
        <span className="font-medium text-slate-800">{currentUser.name}</span>
        <button
          onClick={() => setCurrentUser(null)}
          className="text-slate-400 hover:text-slate-600 underline"
        >
          switch
        </button>
      </div>
    );
  }

  if (!showNewUserForm) {
    return (
      <div className="flex items-center gap-2">
        <select
          className="border rounded px-2 py-1 text-sm"
          defaultValue=""
          onChange={(e) => {
            const user = users.find((u) => String(u.id) === e.target.value);
            if (user) setCurrentUser(user);
          }}
        >
          <option value="" disabled>
            Select who you are…
          </option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>
        <button
          onClick={() => setShowNewUserForm(true)}
          className="text-sm text-indigo-600 hover:underline"
        >
          + new user
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="absolute right-0 top-2 bg-white border border-slate-200 rounded-lg shadow-lg p-4 w-72 z-10">
        <form onSubmit={handleCreate} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              autoFocus
              placeholder="e.g. Alice"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded px-2 py-1.5 text-sm w-full"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Email <span className="text-slate-400">(optional)</span>
            </label>
            <input
              placeholder="e.g. alice@example.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded px-2 py-1.5 text-sm w-full"
            />
          </div>
          {error && <p className="text-red-600 text-xs">{error}</p>}
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="text-sm bg-indigo-600 text-white px-3 py-1.5 rounded disabled:opacity-50"
            >
              {submitting ? "Creating…" : "Create"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowNewUserForm(false);
                setError("");
              }}
              className="text-sm text-slate-400"
            >
              cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
