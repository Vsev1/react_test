import {useState} from "react";
import {useNavigate} from "react-router-dom";
import api from "../api/api";


function Register(){

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "user",
    });

    const changeHandler = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        try {

            await api.post(
                "/auth/register",
                form
            );

            navigate("/login");

        } catch (e) {
            console.log(e);
        }
    };

    return (
        <section className="sectiom__register">
            <div className="container">
                <div className="register__content">
                    <div className="register__form">
                        <h2 className="text-center mb-4">Реєстрація</h2>
                        <form onSubmit={submitHandler} className="flex flex-col gap-4">
                            <input type="text" name="name" placeholder="Ім'я" onChange={changeHandler}/>
                            <input type="email" name="email" placeholder="Email" onChange={changeHandler}/>
                            <input type="password" name="password" placeholder="Пароль" onChange={changeHandler}/>

                            <select name="role" onChange={changeHandler}>
                                <option value="user">Користувач</option>
                                <option value="admin">Адміністратор</option>
                            </select>
                            <button type="submit">Зареєструватися</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Register;