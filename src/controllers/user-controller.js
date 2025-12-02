const UserSerice=require("../services/user-service");

const userService=new UserSerice();

const signup=async(req,res)=>{
    try {
        const response=await userService.signUp({
            email:req.body.email,
            password:req.body.password,
            name:req.body.name
        });
        return res.status(201).json({
            success:true,
            message:"Successfully created a new user",
            data:response,
            err:{}
        });
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Something went wrong in creating the user",
            data:{},
            err:error
        });
    }
}

const login=async(req,res)=>{
    try {
        const token=await userService.signin(req.body);
        return res.status(200).json({
            success:true,
            message:"Successfully logged in",
            data:token,
            err:{}
        });
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"Something went wrong in logging in the user",
            data:{},
            err:error
        });
    }
}

module.exports={
    signup,
    login
};