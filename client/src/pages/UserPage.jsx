import {useParams, useSearchParams} from "react-router-dom";

function UserPage(){

    const {name} = useParams();
    const [searchParams] = useSearchParams();

    const role = searchParams.get("role");
    const age = searchParams.get("age");

    return (
        <div className="user__page">
            <div className="container">
                <div className="user__content">

                    <h2>Сторінка користувача</h2>

                    <p className="mt-4">
                        Користувач: <b>{name}</b>
                    </p>

                    <p>
                        Role: <b>{role}</b>
                    </p>

                    <p>
                        Age: <b>{age}</b>
                    </p>

                </div>
            </div>
        </div>
    );
}

export default UserPage;