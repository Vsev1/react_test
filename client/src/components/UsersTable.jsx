import {useEffect, useState} from "react";
import api from "../api/api.js";

import UserRow from "./UserRow.jsx";
import UserForm from "./UserForm.jsx";
import {useAuth} from "../auth/useAuth.js";

function UsersTable(){

    const [users, setUsers] = useState([]);

    const {user} = useAuth();


    const getUsers = async () => {

        try {

            const {data} = await api.get("/users");

            setUsers(data);

        } catch (e) {
            console.log(e);
        }
    };


    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getUsers();
    }, []);


    return (
        <section className="sectiom__first">
            <div className="container">
                <div className="first__content">
                    <h1 className="text-center mb-6">Таблиця користувачів</h1>
                    <div className="users__table">
                        {
                            user?.role === "admin"
                            &&
                            <UserForm getUsers={getUsers}/>
                        }
                        <div className="overflow-x-scroll">
                            <table>
                                <thead>
                                <tr>
                                    <th>Ім'я</th>
                                    <th>Email</th>
                                    <th>Роль</th>
                                    {
                                        user?.role === "admin" && <th>Дії</th>
                                    }
                                </tr>
                                </thead>

                                <tbody>
                                {
                                    users.map((item) => (
                                        <UserRow
                                            key={item._id}
                                            item={item}
                                            getUsers={getUsers}
                                            isAdmin={user?.role === "admin"}
                                        />
                                    ))
                                }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default UsersTable;
