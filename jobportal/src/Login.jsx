import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { RiUser3Fill } from "react-icons/ri";
import { GoogleLogin } from "@react-oauth/google";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
const navigate = useNavigate();

const {
register,
handleSubmit,
formState: { errors },
} = useForm();

const onSubmit = async (data) => {
try {
const res = await axios.post(
"http://localhost:3000/api/auth/login",
data
);


  localStorage.setItem("token", res.data.token);

  if (res.data.user) {
    localStorage.setItem("user", JSON.stringify(res.data.user));
  }

  toast.success("Login Successful!");

  setTimeout(() => {
    navigate("/jobs");
  }, 1000);
} catch (error) {
  toast.error(error.response?.data?.message || "Login Failed");
}


};

const handleGoogleSuccess = (credentialResponse) => {
console.log("Google Login Success:", credentialResponse);

localStorage.setItem(
  "googleToken",
  credentialResponse.credential
);

toast.success("Google Login Successful!");

setTimeout(() => {
  navigate("/jobs");
}, 1000);

};

const handleGoogleError = () => {
toast.error("Google Login Failed");
};

return (
  <>
    {" "}
    <div className="parent">
      {" "}
      <div className="form_data">
        {" "}
        <div className="register_icon">
          {" "}
          <RiUser3Fill className="icon2" />{" "}
        </div>
        <div className="register">
          <h2>Login Form</h2>
        </div>
        <div className="row">
          <hr />
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="credentials">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter Your Email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            {errors.email && <p>{errors.email.message}</p>}
          </div>

          <div className="credentials">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Your Password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
                pattern: {
                  value: /^(?=.*[A-Z])(?=.*\d).+$/,
                  message: "Must contain 1 uppercase & 1 number",
                },
              })}
            />
            {errors.password && <p>{errors.password.message}</p>}
          </div>

          <button type="submit">Login</button>
        <div className="divider">
             <span>OR</span>
        </div>
          <div
            style={{
              marginTop: "20px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div className="google-login-container">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                width="350"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
    <ToastContainer
      position="top-right"
      autoClose={2000}
      hideProgressBar={false}
      closeOnClick
      pauseOnHover
      draggable
      theme="light"
    />
  </>
);
};

export default Login;
