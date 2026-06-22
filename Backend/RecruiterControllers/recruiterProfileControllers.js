import RecruiterProfile from "../Models/recruiterProfilemodel.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

const uploadToCloudinary = (fileBuffer, folder, resourceType = "image") => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      },
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};

export const createRecruiterProfile = async (req, res) => {
  try {
    let logoData = {
      url: "",
      public_id: "",
    };

    if (req.files?.companyLogo?.length > 0) {
      const result = await uploadToCloudinary(
        req.files.companyLogo[0].buffer,
        "company_logos",
        "image",
      );

      logoData = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    const recruiterProfile = await RecruiterProfile.create({
      recruiterId: req.body.recruiterId,

      companyName: req.body.companyName,

      companyEmail: req.body.companyEmail,

      companyDescription: req.body.companyDescription,

      companyLocation: req.body.companyLocation,

      industry: req.body.industry,

      companySize: req.body.companySize,

      foundedYear: req.body.foundedYear,

      companyLogo: logoData,
    });

    return res.status(201).json({
      success: true,
      message: "Recruiter Profile Created Successfully",
      recruiterProfile,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
