import mongoose from "mongoose";

const userProfileSchema = new mongoose.Schema({
  BasicInfo: {
    Username: {
      type: String,
      required: true,
    },

    Email: {
      type: String,
      required: true,
    },

    MobileNo: {
      type: String,
      required: true,
    },

    Date_of_birth: {
      type: Date,
      required: true,
    },

    Gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true,
    },
    ProfilePic: {
      url: String,
      public_id: String,
    },
  },

  Education: {
    Academic_Background: {
      type: String,
      required: true,
    },

    Certifications: {
      url: String,
      public_id: String,
    },

    Skills: {
      type: [String],
      default: [],
    },

    Resume: {
      url: String,
      public_id: String,
    },
  },
});

const Profile = mongoose.model("Profile", userProfileSchema);

export default Profile;
