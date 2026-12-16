import authService from "../services/authService.js";
import { createContext, useState, useEffect, useContext } from "react";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const [ user, setUser ] = useState(null);
  const [ isLoading, setIsLoading ] = useState(true);

  useEffect(() => {
    const unsub = authService.subscribeToChange((found) => {
      setUser(found);
      setIsLoading(false);
    });

    // cleanup function
    return () => unsub();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
export function useAuth() {
  return useContext(AuthContext); 
}
