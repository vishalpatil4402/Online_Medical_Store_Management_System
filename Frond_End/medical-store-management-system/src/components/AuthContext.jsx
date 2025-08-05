import { createContext, useEffect, useState } from "react";
import axios from "axios";


axios.defaults.withCredentials = true;

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const res = await axios.get("http://localhost:8077/api/user/current-user", {
          withCredentials: true, 
        });
        setUser(res.data);
        setError(null);
      } catch (err) {
        console.error("User not authenticated:", err);
        setUser(null);
        setError("User not authenticated");
      } finally {
        setLoading(false);
      }
    };

    fetchCurrentUser();
  }, []);

  if (loading) return <div>Loading session...</div>;

  return (
    <AuthContext.Provider value={{ user, setUser, error }}>
      {children}
    </AuthContext.Provider>
  );
};
