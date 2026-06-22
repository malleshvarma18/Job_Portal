import React, { useState, useRef,useEffect } from "react";
import { RxAvatar } from "react-icons/rx";
import { FaUserEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ProfileForm = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  // const user = JSON.parse(localStorage.getItem("user"));
  const [formData, setFormData] = useState({
    Username: "",
    Email: "",
    MobileNo: "",
    Date_of_birth: "",
    Gender: "",
    Academic_Background: "",
    Skills: "",
  });

  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);
  const [resume, setResume] = useState(null);
  const [certification, setCertification] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));

        const res = await axios.get(
          `http://localhost:3000/api/profile/${user._id}`,
        );

        const profile = res.data.profile;

        setFormData({
          Username: profile.BasicInfo.Username,
          Email: profile.BasicInfo.Email,
          MobileNo: profile.BasicInfo.MobileNo,
          Date_of_birth: profile.BasicInfo.Date_of_birth,
          Gender: profile.BasicInfo.Gender,
          Academic_Background: profile.Education.Academic_Background,
          Skills: profile.Education.Skills.join(", "),
        });

        setPreview(profile.BasicInfo.ProfilePic?.url);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, []);
  const changeHandler = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const data = new FormData();
      data.append("userId", user._id);
      data.append("Username", formData.Username);
      data.append("Email", formData.Email);
      data.append("MobileNo", formData.MobileNo);
      data.append("Date_of_birth", formData.Date_of_birth);
      data.append("Gender", formData.Gender);
      data.append("Academic_Background", formData.Academic_Background);
      data.append("Skills", formData.Skills);

      if (profilePic) {
        data.append("profilePic", profilePic);
      }

      if (resume) {
        data.append("resume", resume);
      }

      if (certification) {
        data.append("certification", certification);
      }
      let res;
       if (isEditing) {
      res = await axios.put(
        `http://localhost:3000/api/profile/update/${user._id}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      )}
      else {
      res = await axios.post(
        "http://localhost:3000/api/profile/create",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Profile Created Successfully");
    }

      console.log(res.data);

      

      navigate("/jobs");
    } catch (error) {
      console.log(error.response?.data);

      alert(error.response?.data?.message || "Failed to create profile");
    }
  };

  return (
    <div className="profile-container">
      <form className="profile-form" onSubmit={submitHandler}>
        <h2>Candidate Profile</h2>

        {/* Profile Picture */}
        <div className="avatar-container">
          {preview ? (
            <img
              src={preview}
              alt="Profile Preview"
              className="profile-image"
              onClick={() => fileInputRef.current.click()}
            />
          ) : (
            <RxAvatar
              className="icons"
              onClick={() => fileInputRef.current.click()}
            />
          )}

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={(e) => {
              const file = e.target.files[0];

              if (file) {
                setProfilePic(file);
                setPreview(URL.createObjectURL(file));
              }
            }}
          />
        </div>

        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="Username"
            value={formData.Username}
            onChange={changeHandler}
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="Email"
            value={formData.Email}
            onChange={changeHandler}
            required
          />
        </div>

        <div className="form-group">
          <label>Mobile Number</label>
          <input
            type="text"
            name="MobileNo"
            value={formData.MobileNo}
            onChange={changeHandler}
            required
          />
        </div>

        <div className="form-group">
          <label>Date of Birth</label>
          <input
            type="date"
            name="Date_of_birth"
            value={formData.Date_of_birth}
            onChange={changeHandler}
            required
          />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select
            name="Gender"
            value={formData.Gender}
            onChange={changeHandler}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Academic Background</label>
          <input
            type="text"
            name="Academic_Background"
            value={formData.Academic_Background}
            onChange={changeHandler}
            placeholder="B.Tech CSE, MCA, MBA..."
            required
          />
        </div>

        <div className="form-group">
          <label>Skills</label>
          <textarea
            name="Skills"
            value={formData.Skills}
            onChange={changeHandler}
            placeholder="Java, React, Node.js, MongoDB"
          />
        </div>

        <div className="form-group">
          <label>Resume</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setResume(e.target.files[0])}
          />
        </div>

        <div className="form-group">
          <label>Certifications</label>
          <input
            type="file"
            onChange={(e) => setCertification(e.target.files[0])}
          />
        </div>

        <button className="submit-btn" type="submit">
          {isEditing ? "Update Profile" : "Create Profile"}
        </button>

        <button
          className="edit-btn"
          type="button"
          onClick={() => setIsEditing(true)}
        >
          <FaUserEdit className="profile-edit" />
          Edit Profile
        </button>
      </form>
    </div>
  );
};

export default ProfileForm;
