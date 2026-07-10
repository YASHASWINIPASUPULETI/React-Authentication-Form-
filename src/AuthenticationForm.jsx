import { useState } from "react";

function App() {
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");

const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "" || password === "") {
    alert("Please fill all the details");
    } else if (password.length < 6) {
    alert("Password must contain at least 6 characters");
    } else {
    alert("Login Successful");
    }
};

return (
    <div
    style={{
        width: "400px",
        margin: "80px auto",
        padding: "25px",
        border:"2px solid black",
        borderRadius: "10px",
        backgroundColor: "aliceblue",
        boxShadow:"0px 4px 15px black"
    }}
    >
    <h2
        style={{
        textAlign: "center",
        marginBottom: "30px",
        }}
    >
        User Authentication
    </h2>

    <form onSubmit={handleSubmit}>
        <label
        style={{
            display: "block",
            textAlign: "left",
            fontWeight: "bold",
            fontSize: "18px",
            marginBottom: "8px",
        }}
        >
        Username:
        </label>

        <input
        type="text"
        placeholder="Enter Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
            width: "95%",
            padding: "10px",
            border: "1px solid gray",
            borderRadius: "5px",
            fontSize: "16px",
        }}
        />

        <label
        style={{
            display: "block",
            textAlign: "left",
            fontWeight: "bold",
            fontSize: "18px",
            marginTop: "20px",
            marginBottom: "8px",
        }}
        >
        Password:
        </label>

        <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
            width: "95%",
            padding: "10px",
            border: "1px solid gray",
            borderRadius: "5px",
            fontSize: "16px",
        }}
        />

        <button
        type="submit"
        style={{
            width: "100%",
            padding: "12px",
            marginTop: "25px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontSize: "18px",
            cursor: "pointer",
        }}
        >
        Login
        </button>
    </form>
    </div>
);
}

export default App;