import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUser } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/register",
        data,
      );

      toast.success("Registration Successful!");
      // console.log(res.data.user.role)
      // console.log(res.role)
      console.log("Response:", res.data);
      console.log("Selected Role:", data.role);

      if (data.role === "jobseeker") {
        navigate("/login");
      } else if (data.role === "recruiter") {
        navigate("/recruiterprofile");
      }
      // }, 1000);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <>
      <div className="parent">
        {/* <div className="row">
         
          <hr />
        // </div> */}

        <div className="form_data">
          <div className="register_icon">
            <FaUser className="icon2" />
          </div>
          <div className="register">
            <h2>Registration Form</h2>
          </div>
          <div className="row">
            <hr />
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Username */}
            <div className="credentials">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter Your Username"
                {...register("username", {
                  required: "Username is required",
                  minLength: {
                    value: 3,
                    message: "Minimum 3 characters required",
                  },
                  pattern: {
                    value: /^[A-Za-z]+$/,
                    message: "Only alphabets allowed",
                  },
                })}
              />
              {errors.username && <p>{errors.username.message}</p>}
            </div>

            {/* Email */}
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

            {/* Password */}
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

            {/* Role */}
            <div className="credentials">
              <label>Role</label>
              <select
                {...register("role", {
                  required: "Role is required",
                })}
              >
                <option value="jobseeker">Job Seeker</option>
                <option value="recruiter">Recruiter</option>
              </select>
              {errors.role && <p>{errors.role.message}</p>}
            </div>

            <button type="submit">Register</button>
          </form>
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
    </>
  );
};

export default Register;
