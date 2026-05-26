import {Link} from "react-router-dom";

const usersList = [
    {name: "seva", role: "user", age: 25},
    {name: "admin", role: "admin", age: 30},
    {name: "john", role: "user", age: 18},
];

function UsersListPage(){

    return (
        <section className="user__page">
            <div className="container">
                <div className="users-list__content">
                    <h1 className="text-3xl mb-5">Користувачі</h1>
                    <ul className="flex flex-col gap-3">
                        {usersList.map((user) => (
                            <li key={user.name}>
                                <Link to={`/users/${user.name}?role=${user.role}&age=${user.age}`} className="text-blue-500 underline">
                                    {user.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

export default UsersListPage;