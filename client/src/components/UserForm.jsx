import {useState} from "react";
import api from "../api/api";
import Select from "react-select";

function UserForm({getUsers}){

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

            getUsers();

            setForm({
                name: "",
                email: "",
                password: "",
                role: "user",
            });

        } catch (e) {
            console.log(e);
        }
    };

    const roleOptions = [
        { value: "user", label: "Користувач" },
        { value: "admin", label: "Адміністратор" },
    ];

    return (
        <form onSubmit={submitHandler} className="flex gap-4 flex-wrap">
            <input type="text" name="name" value={form.name} placeholder="Ім'я" onChange={changeHandler}/>
            <input type="email" name="email" value={form.email} placeholder="Email" onChange={changeHandler}/>
            <input type="password" name="password" value={form.password} placeholder="Пароль" onChange={changeHandler}/>

            <Select
                name="role"
                options={roleOptions}
                value={roleOptions.find(option => option.value === form.role)}
                onChange={(selectedOption) =>
                    setForm(prev => ({
                        ...prev,
                        role: selectedOption.value
                    }))
                }
                styles={{
                    control: (base) => ({
                        ...base,
                        backgroundColor: "transparent",
                        borderRadius: "20px",
                        minHeight: "56px",
                        padding: "0 15px",
                        boxShadow: "none",
                        cursor: "pointer",
                        border: "1px solid #111827",

                        "&:hover": {
                            border: "1px solid #111827",
                        },

                        borderColor: "#111827",
                    }),

                    input: (base) => ({
                        ...base,
                        margin: 0,
                        padding: 0,
                    }),

                    valueContainer: (base) => ({
                        ...base,
                        padding: "0px",
                    }),

                    singleValue: (base) => ({
                        ...base,
                        color: "rgba(17,24,39,0.6)",
                    }),

                    placeholder: (base) => ({
                        ...base,
                        color: "rgba(17,24,39,0.6)",
                    }),

                    menu: (base) => ({
                        ...base,
                        backgroundColor: "#111",
                        borderRadius: "12px",
                        overflow: "hidden",
                    }),

                    option: (base, state) => ({
                        ...base,
                        backgroundColor: state.isFocused ? "#222" : "#111",
                        color: "#F9FAFB",
                        cursor: "pointer",
                    }),

                    dropdownIndicator: (base) => ({
                        ...base,
                        color: "#111827",
                        opacity: 0.6,

                        "&:hover": {
                            color: "#111827",
                            opacity: 0.6,
                        }
                    }),

                    indicatorSeparator: () => ({
                        display: "none",
                    }),
                }}
            />

            <button type="submit">Додати користувача</button>
        </form>
    );
}

export default UserForm;