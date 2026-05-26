import {Link, Outlet} from "react-router-dom";

function ProductPage(){

    return (
        <div className="product__page">
            <div className="container">
                <div className="product__content">
                    <h1 className="mb-2.5">Продукти</h1>

                    <nav className="flex gap-3 mb-5">
                        <Link to="phones">Телефони</Link>
                        <Link to="laptops">Ноутбуки</Link>
                        <Link to="tablets">Планшети</Link>
                    </nav>

                    <Outlet />
                </div>
            </div>
        </div>
    );
}

export default ProductPage;