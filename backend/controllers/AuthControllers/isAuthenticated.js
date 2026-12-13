 const isAuthenticated = async (req,res)=>{
    try{
        return res.json({success:true,message:"User is authenticated"});
    }catch (err){
        return  res.json({success:false,message:`Error while verifying email: ${err.message}`})
    }
}
export default isAuthenticated;