import { Link } from 'react-router-dom';

function NavMenu({ onClick }) {
    return (
        <nav className="nav__menu">
            <Link to="/" onClick={onClick}>Головна</Link>
            <Link to="/users" onClick={onClick}>Користувачі</Link>
            <Link to="/products" onClick={onClick}>Продукти</Link>
        </nav>
    );
}

export default NavMenu;