// import { Link, Outlet } from "react-router-dom";
// import UserPicker from "./UserPicker";
//
// export default function Layout() {
//   return (
//     <div className="min-h-screen bg-slate-50 text-slate-900">
//       <header className="bg-white border-b border-slate-200">
//         <div className="bg-white border-b border-slate-200">
//           <Link to="/" className="font-semibold text-lg text-indigo-700">
//             SplitSmart
//           </Link>
//           <UserPicker />
//         </div>
//       </header>
//       <main className="max-w-3xl mx-auto px-4 py-6">
//         <Outlet />
//       </main>
//     </div>
//   );
// }

import { Link, Outlet } from "react-router-dom";
import UserPicker from "./UserPicker";

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold text-lg text-indigo-700">
            SplitSmart
          </Link>
          <UserPicker />
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
