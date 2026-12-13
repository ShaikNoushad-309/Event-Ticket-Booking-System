 const logout = async (req,res)=> {
try{

      console.log("In logout controller ");
        console.log("Res: ",res);

    res.clearCookie("token");
    return res.status(200).json({success: true, message: "User logged out successfully"});
}catch (err){
    return res.status(400).json({success: false, message: `Error while logging out: ${err.message}`});
}
}
export default logout;