import React, { useState } from "react";
import { FaUserTie } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const RecruiterProfile = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    companyEmail: "",
    companyDescription: "",
    companyLocation: "",
    industry: "",
    companySize: "",
    foundedYear: "",
  });

  const [companyLogo, setCompanyLogo] = useState(null);
  const [preview, setPreview] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setCompanyLogo(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        alert("Please login first");
        return;
      }

      const data = new FormData();

      data.append("recruiterId", user._id);
      data.append("companyName", formData.companyName);
      data.append("companyEmail", formData.companyEmail);
      data.append("companyDescription", formData.companyDescription);
      data.append("companyLocation", formData.companyLocation);
      data.append("industry", formData.industry);
      data.append("companySize", formData.companySize);
      data.append("foundedYear", formData.foundedYear);

      if (companyLogo) {
        data.append("companyLogo", companyLogo);
      }

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:3000/api/recruiter/recruiterprofile",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        },
      );

      alert(response.data.message);

      navigate("/jobs");
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message || "Failed to create recruiter profile",
      );
    }
  };

  return (
    <div className="recruiter-container">
      <div className="recruiter-card">
        <FaUserTie className="recruitericons" />

        <h2 className="recruiter-title">Recruiter Profile</h2>

        <form className="recruiter-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Company Email</label>
            <input
              type="email"
              name="companyEmail"
              value={formData.companyEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Company Description</label>
            <textarea
              name="companyDescription"
              rows="4"
              value={formData.companyDescription}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Company Location</label>
            <input
              type="text"
              name="companyLocation"
              value={formData.companyLocation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Industry</label>
            <input
              type="text"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Company Size</label>
            <select
              name="companySize"
              value={formData.companySize}
              onChange={handleChange}
              required
            >
              <option value="">Select Size</option>
              <option value="1-10">1-10</option>
              <option value="11-50">11-50</option>
              <option value="51-200">51-200</option>
              <option value="201-500">201-500</option>
              <option value="500+">500+</option>
            </select>
          </div>

          <div className="form-group">
            <label>Founded Year</label>
            <input
              type="number"
              name="foundedYear"
              value={formData.foundedYear}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Company Logo</label>

            <input type="file" accept="image/*" onChange={handleLogoChange} />

            {preview && (
              <img
                src={preview}
                alt="Company Logo"
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "10px",
                  marginTop: "10px",
                }}
              />
            )}
          </div>

          <button type="submit" className="submit-btn">
            Create Recruiter Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default RecruiterProfile;
