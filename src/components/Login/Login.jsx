import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Link } from "react-router";
import { auth } from "../../firebase/firebase.init";

const Login = () => {
    const [error, setError] = useState('')
  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email,password);
    signInWithEmailAndPassword(auth,email.password)
    .then(result=>{
        console.log(result.user)
    })
    .catch(error=>{
        console.log(error.message)
        setError(error.message);
    })
  };
  return (
    <div className=" flex justify-center items-center flex-col">
      <h1 className="text-6xl m-6">Login</h1>
      <form onSubmit={handleLogin}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            className="input"
            placeholder="Email"
          />

          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            className="input"
            placeholder="Password"
          />

          <button className="btn btn-neutral mt-4">Login</button>
           {
        error && <p className="text-red-500">{error}</p>
      }

      <p>
            New to our Website? Please{" "}
            <Link to="/register" className="text-blue-500 underline">
              Register
            </Link>
          </p>
        </fieldset>
      </form>
     
    </div>
  );
};

export default Login;
