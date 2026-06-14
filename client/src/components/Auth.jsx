import {Link} from "react-router-dom";
import {useAuth} from "../auth/useAuth.js";

function Auth({user}) {
    const {logout} = useAuth();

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
