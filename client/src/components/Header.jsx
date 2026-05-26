import {Link} from "react-router-dom";
import NavMenu from "./NavMenu.jsx";
import {useEffect, useState} from "react";
import Auth from "./Auth.jsx";
import {AUTH_CHANGED_EVENT} from "../auth/authEvents.js";

function Header() {
    // const user = JSON.parse(localStorage.getItem("user"));

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user"));
        } catch {
            return null;
        }
    });

    useEffect(() => {
        const syncUser = () => {
            try {
                setUser(JSON.parse(localStorage.getItem("user")));
            } catch {
                setUser(null);
            }
        };

        window.addEventListener(AUTH_CHANGED_EVENT, syncUser);
        window.addEventListener("storage", syncUser);
        return () => {
            window.removeEventListener(AUTH_CHANGED_EVENT, syncUser);
            window.removeEventListener("storage", syncUser);
        };
    }, []);


    const [isOpen, setIsOpen] = useState(false);

    const openMenu = () => {
        setIsOpen(true);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };


    return (
        <header className="absolute top-0 left-0 w-full z-50">
            <div className="container">
                <div className="header__content flex flex-row justify-between items-center">
                    <Link to="/" className="header__logo flex items-center">
                        <p>Logo</p>
                    </Link>
                    <div className="hidden lg:block">
                        <NavMenu/>
                    </div>
                    <div className="hidden lg:flex gap-4 items-center">
                        <Auth user={user}/>
                    </div>
                    <div className="header__burger flex flex-col justify-between lg:hidden" onClick={openMenu}>
                        <span></span><span></span><span></span>
                    </div>
                </div>
                <div className={`header__mobile ${isOpen ? "active" : ""}`}>
                    <div className="container">
                        <div className="overlay"></div>
                        <div className="header__mobile-content">
                            <div className="header__mobile-top flex items-center justify-between">
                                <div className="header__mobile-logo">
                                    Logo
                                </div>
                                <div className="close__burger cursor-pointer" onClick={closeMenu}>
                                    <span></span><span></span>
                                </div>
                            </div>
                            <NavMenu onClick={closeMenu}/>

                            <div className="header__mobile-auth flex gap-4 items-center mt-8">
                                <Auth user={user}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;