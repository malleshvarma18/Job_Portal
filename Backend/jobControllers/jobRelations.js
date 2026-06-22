import Job from "../Models/jobmodels.js";

export const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      description,
      location,
      skills_required,
      salary,
      experience,
      jobType,
      recruiterId,
    } = req.body;

    const job = await Job.create({
      title,
      company,
      description,
      location,
      skills_required,
      salary,
      experience,
      jobType,
      recruiterId,
    });

    res.status(201).json({
      success: true,
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
export const getJobs=async(req,res)=>{
  try{
    const getjob=await Job.find();
    console.log(getjob)
  return res.json({
    success:true,
    getjob,
  })
}catch(error){
  return res.json({success:false,message:error.message})
}
}

export const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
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