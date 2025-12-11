import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";



function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (savedUsers.length === 0) {
      alert(" Please signup ");
      return;
    }

    const user = savedUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      alert("Login successful!");
      navigate("/home");
    } else {
      alert("Invalid email or password");
    }
  }

    
    return (
        <>
            <div>
                <div className="login">
                    <div>
                        <input type="text" placeholder="Enter Your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>

                    <div>
                        <input type="text" placeholder="Enter Your Password" value={password} onChange={(e) => setPassword(e.target.value)}   />
                    </div>

                    <button onClick={ handleLogin}>Submit</button>
                </div>
            </div>
            <Link to="/signup">Signup</Link>
        </>
    )

}
export default Login;