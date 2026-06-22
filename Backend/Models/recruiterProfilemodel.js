import mongoose from "mongoose";


const recruiterProfile=new mongoose.Schema({
    recruiterId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true,
    },
    companyName:{
        type:String,
        required:true,
        trim:true,
    },
    companyEmail:{
        type:String,
        required:true,
        trim:true,
    },
    companyDescription:{
        type:String,
        required:true,
    },
    companyLocation:{
        type:String,
        required:true,
    },
    industry:{
        type:String,
        required:true,
    },
    companySize:{
        type:String,
        enum:[
            "1-10",
            "11-50",
            "51-200",
            "201-500",
            "500+",
        ],
        required:true,
    },
    foundedYear:{
        type:Number,
    },
    companyLogo:{
        url:{
            type:String,
            default:"",
        },
    
    public_id:{
        type:String,
        default:"",
    },
},
  

})

const RecruiterProfile=mongoose.model("RecruiterProfile",recruiterProfile);
export default RecruiterProfile;