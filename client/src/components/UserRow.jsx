import api from "../api/api";
import {useState} from "react";
import Select from "react-select";

function UserRow({item, getUsers, isAdmin}){

    const [isEdit, setIsEdit] = useState(false);

    const [form, setForm] = useState({
        name: item.name,
        email: item.email,
        role: item.role,
    });

    const changeHandler = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const deleteUser = async () => {

        try {

            await api.delete(`/users/${item._id}`);

            getUsers();

        } catch (e) {
            console.log(e);
        }
    };

    const updateUser = async () => {

        try {

            await api.put(
                `/users/${item._id}`,
                form
            );

            setIsEdit(false);

            getUsers();

        } catch (e) {
            console.log(e);
        }
    };


    const roleOptions = [
        { value: "user", label: "Користувач" },
        { value: "admin", label: "Адміністратор" },
    ];

    return (
        <tr>
            <td>
                {
                    isEdit ? <input type="text" name="name" value={form.name} onChange={changeHandler}/> : item.name
                }
            </td>
            <td>
                {
                    isEdit ? <input type="email" name="email" value={form.email} onChange={changeHandler}/> : item.email
                }
            </td>
            <td>
                {
                    isEdit
                        ?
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
                            menuPortalTarget={document.body}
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
                                    margin: "0 15px",
                                    minWidth: "180px",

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

                                menuPortal: (base) => ({
                                    ...base,
                                    zIndex: 9999,
                                }),
                            }}
                        />
                        :
                        item.role
                }
            </td>

            {
                isAdmin
                &&
                <td>
                    <div className="flex flex-col mx-2 sm:mx-0 sm:flex-row justify-center gap-2">
                        {
                            isEdit
                                ?
                                <button onClick={updateUser} className="button__save">Зберегти</button>
                                :
                                <button onClick={() => setIsEdit(true)} className="button__edit">Редагувати</button>
                        }

                        <button onClick={deleteUser} className="button__delete"> Видалити</button>
                    </div>
                </td>
            }
        </tr>
    );
}

export default UserRow;