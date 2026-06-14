import {useEffect, useMemo, useState} from "react";
import {AuthContext} from "./authContext.js";

function getStoredUser() {
    try {
        return JSON.parse(localStorage.getItem("user"));
    } catch {
        return null;
    }
}

export function AuthProvider({children}) {
    const [token, setToken] = useState(() => localStorage.getItem("token"));
    const [user, setUser] = useState(getStoredUser);

    const login = ({token: nextToken, user: nextUser}) => {
        localStorage.setItem("token", nextToken);
        localStorage.setItem("user", JSON.stringify(nextUser));
        setToken(nextToken);
        setUser(nextUser);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
    };

    useEffect(() => {
        const syncAuth = () => {
            setToken(localStorage.getItem("token"));
            setUser(getStoredUser());
        };

        window.addEventListener("storage", syncAuth);

        return () => {
            window.removeEventListener("storage", syncAuth);
        };
    }, []);

    const value = useMemo(() => ({
        token,
        user,
        isAuthed: Boolean(token),
        login,
        logout,
    }), [token, user]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
