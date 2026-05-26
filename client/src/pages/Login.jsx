import {useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../api/api";
import {dispatchAuthChanged} from "../auth/authEvents.js";

function Login() {
    const navigate = useNavigate();
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const changeHandler = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const {data} = await api.post("/auth/login", form);

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            dispatchAuthChanged();

            navigate("/");
        } catch (e) {
            const message = e?.response?.data?.message || "Login failed";
            setError(message);
            console.log(e?.response?.data || e);
        }
    };

    return (
        <section className="sectiom__login">
            <div className="container">
                <div className="login__content">
                    <div className="login__form">
                        <h2 className="text-center mb-4">Вхід</h2>
                        <form onSubmit={submitHandler} className="flex flex-col gap-4">
                            <input type="email" name="email" placeholder="Email" onChange={changeHandler}/>
                            <input type="password" name="password" placeholder="Пароль" onChange={changeHandler}/>
                            <button type="submit">Увійти</button>
                            {error ? <p className="text-red-500">{error}</p> : null}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Login;
