import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebase.init";
import { useState } from "react";
import { FaEye } from "react-icons/fa";
import { IoIosEyeOff } from "react-icons/io";
import { Link } from "react-router";
const Register = () => {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const handleRegister = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    const terms = event.target.terms.checked;
    console.log(terms);
    // const length6Pattern = /^.{6,}$/;
    // const casePattern = /^(?=.*[a-z])(?=.*[A-Z]).*$/;
    // const specialCharacterRegex =
    //   /^(?=.*[!@#$%^&*(),.?":{}|<>_\-+=/\\[\];']).+$/;
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*]).{6,}$/;
    //Reset Error
    setSuccess(false);
    setError("");
    // if (!length6Pattern.test(password)) {
    //   setError("Password must be 6 characters or longer");
    //   console.log("password did not match");
    //   return;
    // } else if (!casePattern.test(password)) {
    //   setError(
    //     "Password must have at least one uppercase and lower case letter",
    //   );
    //   return;
    // } else if (!specialCharacterRegex.test(password)) {
    //   setError("Password must contain at least one special character.");
    //   return;
    // }
    if (!terms) {
      setError("Please except our terms and condition");
      return;
    }
    if (!passwordPattern.test(password)) {
      setError(
        "Password must be at least 6 characters long and contain at least one uppercase letter, one lowercase letter, and one special character.",
      );
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        const user = result.user;
        setSuccess(true);
        event.target.reset();
        console.log(user);
      })
      .catch((error) => {
        setError(error.message);
        console.log(error.message);
      });
  };
  const handleTogglePasswordShow = (event) => {
    event.preventDefault();
    setShowPassword(!showPassword);
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="input"
                    placeholder="Password"
                  />
                  <button
                    onClick={handleTogglePasswordShow}
                    className="cursor-pointer absolute top-3 right-2"
                  >
                    {showPassword ? <IoIosEyeOff /> : <FaEye />}
                  </button>
                </div>
                <div className="text-left">
                  <label className="label ">
                    <input
                      type="checkbox"
                      name="terms"
                      className="checkbox outline"
                    />
                    Accept our Terms & Condition
                  </label>
                </div>

                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
              {success && (
                <p className="text-green-500">Account created Successfully</p>
              )}
              {error && <p className="text-red-500">{error}</p>}
            </form>
            <p>
              Already have an account? Please{" "}
              <Link className="text-blue-400 underline" to="/login">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
