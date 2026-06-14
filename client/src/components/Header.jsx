import {Link} from "react-router-dom";
import NavMenu from "./NavMenu.jsx";
import {useState} from "react";
import Auth from "./Auth.jsx";
import {useAuth} from "../auth/useAuth.js";

function Header() {
    const {user} = useAuth();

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
