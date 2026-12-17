// import { createContext, useContext, useEffect, useState } from "react";
//
// const CurrentUserContext = createContext(null);
// const STORAGE_KEY = "expense-split:currentUser";
//
// export function CurrentUserProvider({ children }) {
//   const [currentUser, setCurrentUserState] = useState(() => {
//     const stored = localStorage.getItem(STORAGE_KEY);
//     return stored ? JSON.parse(stored) : null;
//   });
//
//   useEffect(() => {
//     if (currentUser) {
//       localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
//     } else {
//       localStorage.removeItem(STORAGE_KEY);
//     }
//   }, [currentUser]);
//
//   return (
//     <CurrentUserContext.Provider
//       value={{ currentUser, setCurrentUser: setCurrentUserState }}
//     >
//       {children}
//     </CurrentUserContext.Provider>
//   );
// }
//
// export function useCurrentUser() {
//   const ctx = useContext(CurrentUserContext);
//   if (!ctx)
//     throw new Error("useCurrentUser must be used within CurrentUserProvider");
//   return ctx;
// }

import { createContext, useContext, useEffect, useState } from "react";

const CurrentUserContext = createContext(null);
const STORAGE_KEY = "expense-split:currentUser";

export function CurrentUserProvider({ children }) {
  const [currentUser, setCurrentUserState] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [currentUser]);

  return (
    <CurrentUserContext.Provider
      value={{ currentUser, setCurrentUser: setCurrentUserState }}
    >
      {children}
    </CurrentUserContext.Provider>
  );
}

export function useCurrentUser() {
  const ctx = useContext(CurrentUserContext);
  if (!ctx)
    throw new Error("useCurrentUser must be used within CurrentUserProvider");
  return ctx;
}
