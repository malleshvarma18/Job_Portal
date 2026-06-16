import usermodel from '../Models/usermodel.js';
export const getUserData=async(req,res)=>{
   try{
       const {userId}=req.body;
       const user=await usermodel.findById(userId);
       if(!user){
        return res.json({success:false,message:"user not found"})
       }
       res.json({
        success:true,
        userData:{
            name:user.name,
            isAccountVerified:user.isAccountVerified
        }
       })
   }catch(error){
    return res.json({success:false,message:error.message})
   }
}