import React from "react";
import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="nav_links">
      <ul className="links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/jobs">Jobs</Link>
        </li>

        <li>
          <Link to="/register">Register</Link>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

        {user?.role === "jobseeker" && (
          <li>
            <Link to="/profile">Profile</Link>
          </li>
        )}

        {user?.role === "recruiter" && (
          <li>
            <Link to="/recruiterprofile">Recruiter Profile</Link>
          </li>
        )}
      </ul>

      <Outlet />
    </div>
  );
};

export default Layout;
