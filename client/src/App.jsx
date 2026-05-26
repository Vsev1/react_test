import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";

import Header from "./components/Header";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Footer from "./components/Footer.jsx";
import HomePage from "./pages/HomePage.jsx";
import UserPage from "./pages/UserPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import PhonesCategory from "./components/PhonesCategory.jsx";
import LaptopsCategory from "./components/LaptopsCategory.jsx";
import TabletsCategory from "./components/TabletsCategory.jsx";
import UsersListPage from "./pages/UsersListPage.jsx";
import {AUTH_CHANGED_EVENT} from "./auth/authEvents.js";
import {useEffect, useState} from "react";

function App(){

    // const isAuthed = Boolean(localStorage.getItem("token"));

    const [isAuthed, setIsAuthed] = useState(() => Boolean(localStorage.getItem("token")));

    useEffect(() => {
        const syncAuth = () => setIsAuthed(Boolean(localStorage.getItem("token")));

        window.addEventListener(AUTH_CHANGED_EVENT, syncAuth);
        window.addEventListener("storage", syncAuth);
        return () => {
            window.removeEventListener(AUTH_CHANGED_EVENT, syncAuth);
            window.removeEventListener("storage", syncAuth);
        };
    }, []);

    return (
        <BrowserRouter>

            <Header/>

            <Routes>
                <Route path="/" element={isAuthed ? <HomePage/> : <Navigate to="/login" replace />}/>
                <Route path="/login" element={isAuthed ? <Navigate to="/" replace /> : <Login/>}/>
                <Route path="/register" element={isAuthed ? <Navigate to="/" replace /> : <Register/>}/>


                <Route path="/users" element={<UsersListPage />} />
                <Route path="/users/:name" element={<UserPage />} />

                <Route path="/products" element={<ProductPage />}>
                    <Route path="phones" element={<PhonesCategory />}/>
                    <Route path="laptops" element={<LaptopsCategory />}/>
                    <Route path="tablets" element={<TabletsCategory />}/>
                </Route>
            </Routes>

            <Footer/>

        </BrowserRouter>
    );
}

export default App;