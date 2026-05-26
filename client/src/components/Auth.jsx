import {Link} from "react-router-dom";
import {dispatchAuthChanged} from "../auth/authEvents.js";

function Auth({user}) {

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        dispatchAuthChanged();

        // window.location.reload();
    };

    return (
        <>
            {
                user
                    ?
                    <button onClick={logout}>
                        Вийти
                    </button>
                    :
                    <>
                        <Link to="/login">
                            Увійти
                        </Link>

                        <Link to="/register">
                            Реєстрація
                        </Link>
                    </>
            }
        </>
    );
}

export default Auth;
