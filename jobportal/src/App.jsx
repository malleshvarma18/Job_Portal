import React from "react";
import Home from "./Home.jsx";
import Jobs from "./Jobs.jsx";
import Register from "./Register.jsx";
import Login from "./Login.jsx";
import Layout from "./Layout.jsx";
import ProfileForm from "./ProfileForm.jsx";
import RecruiterProfile from './recruiterProfile.jsx';
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
          <Route path="profile" element={<ProfileForm />} />
          <Route path="recruiterprofile" element={<RecruiterProfile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
