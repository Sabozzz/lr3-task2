import React, {useState} from "react";
import UserProfile from "./UserProfile";

function UserApp() {
    const [userId, setUserId] = useState(1);
    const handleRefresh = () => {
        const randomId = Math.floor(Math.random() * 10) + 1;
        setUserId(randomId);
    };
    return (
        <div>
            <h1>User Profile</h1>
            <button onClick={handleRefresh}>Load Random User</button>
            <UserProfile userId={userId} />
            <button onClick={() => setUserId(1)}>Load User 1</button>
            <button onClick={() => setUserId(2)}>Load User 2</button>
            <button onClick={() => setUserId(3)}>Load User 3</button>
            <button onClick={handleRefresh}>Random User</button>

        </div>
    );
}
export default UserApp;