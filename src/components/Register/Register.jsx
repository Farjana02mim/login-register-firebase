import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebase.init";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    const terms = event.target.terms.checked;
    console.log(terms);

    const passWordPattern = /^.{6,}$/;
    if (!passWordPattern.test(password)) {
      console.log("password didnt match");
      setError("password must be 6 character");
      return;
    }

    // reset error and success
    setError("");
    setSuccess(false);

    if(!terms){
      setError('Please accept out terms and conditions')
      return
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((res) => {
        console.log(res.user);
        setSuccess(true);
        setError(""); // clear error
      })
      .catch((err) => {
        console.log(err.message);
        setError(err.message); // set error
        setSuccess(false); // reset success
      });
  };

  const handleTogglePasswordShow = (event) => {
    event.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register now!</h1>
        </div>

        <div className="card bg-base-100 w-full max-w-sm shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="Email"
                required
              />

              <label className="label">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="input"
                  placeholder="Password"
                  required
                />
                <button
                  onClick={handleTogglePasswordShow}
                  className="btn btn-xs absolute top-2 right-5"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              <div>
                <label className="label mt-2 mb-2">
                  <input type="checkbox" name="terms" className="checkbox" />
                  Accept our terms and condition
                </label>
              </div>

              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>

              <button className="btn btn-neutral mt-4">Register</button>
            

            {/* Success Message */}
            {success && (
              <p className="text-green-500 mt-2">
                Account created successfully!
              </p>
            )}

            {/* Error Message */}
            {error && <p className="text-red-500 mt-2">{error}</p>}
            </form>
            <p>Already have an account? Please <Link to='/login' className="text-blue-500 underline">Login</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
