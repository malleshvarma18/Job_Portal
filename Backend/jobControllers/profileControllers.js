import Profile from "../Models/profilemodels.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import mongoose from "mongoose";

const uploadToCloudinary = (fileBuffer, folder, resourceType = "raw") => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};

export const createProfile = async (req, res) => {
  try {
    let profilePicData = {
      url: "",
      public_id: "",
    };

    let resumeData = {
      url: "",
      public_id: "",
    };

    let certData = {
      url: "",
      public_id: "",
    };

    // Profile Picture Upload
    if (req.files?.profilePic?.length > 0) {
      const result = await uploadToCloudinary(
        req.files.profilePic[0].buffer,
        "profile_pictures",
        "image",
      );

      profilePicData = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    // Resume Upload
    if (req.files?.resume?.length > 0) {
      const result = await uploadToCloudinary(
        req.files.resume[0].buffer,
        "resumes",
        "raw",
      );

      resumeData = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    // Certification Upload
    if (req.files?.certification?.length > 0) {
      const result = await uploadToCloudinary(
        req.files.certification[0].buffer,
        "certifications",
        "raw",
      );

      certData = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }
   

    const profile = await Profile.create({
      userId: req.body.userId,
      BasicInfo: {
        Username: req.body.Username,
        Email: req.body.Email,
        MobileNo: req.body.MobileNo,
        Date_of_birth: req.body.Date_of_birth,
        Gender: req.body.Gender,

        ProfilePic: profilePicData,
      },

      Education: {
        Academic_Background: req.body.Academic_Background,

        Skills: req.body.Skills
          ? req.body.Skills.split(",").map((skill) => skill.trim())
          : [],

        Resume: resumeData,

        Certifications: certData,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Profile created successfully",
      profile,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    console.log("Update userId:", req.params.userId);

    const existingProfile = await Profile.findOne({
      userId: new mongoose.Types.ObjectId(req.params.userId),
    });
    const profiles = await Profile.find({});
    console.log("All Profiles:", profiles);

    console.log("Existing Profile:", existingProfile);

    const profile = await Profile.findOneAndUpdate(
      { userId: new mongoose.Types.ObjectId(req.params.userId) },
      {
        $set: {
          "BasicInfo.Username": req.body.Username,
          "BasicInfo.Email": req.body.Email,
          "BasicInfo.MobileNo": req.body.MobileNo,
          "BasicInfo.Date_of_birth": req.body.Date_of_birth,
          "BasicInfo.Gender": req.body.Gender,
          "Education.Academic_Background": req.body.Academic_Background,
          "Education.Skills": req.body.Skills
            ? req.body.Skills.split(",").map((skill) => skill.trim())
            : [],
        },
      },
      { returnDocument: "after" },
    );

    res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getProfile = async (req, res) => {
  try {
      console.log("Searching for:", req.params.userId);
    const profile = await Profile.findOne({
      userId: req.params.userId,
    });

    res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
