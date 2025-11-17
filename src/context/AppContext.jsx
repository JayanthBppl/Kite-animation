import { createContext, useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [kiteImage, setKiteImage] = useState(null);
  const [kitesList, setKitesList] = useState([]); // store all kites
  const [layout, setLayout] = useState(null);

  const addKite = (kite) => {
    if (!kite.user) return;
    const exists = kitesList.some(k => k.user.email === kite.user.email);
    if (!exists) {
      setKitesList(prev => [...prev, kite]);
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      kiteImage,
      setKiteImage,
      kitesList,
      addKite,
      layout,
      setLayout,
    }}>
      {children}
    </AppContext.Provider>
  );
}
