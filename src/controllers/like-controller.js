const likeService=require("../services/like-service");

const likeservice=new likeService();

const toogleLike=async(req,res)=>{
    try {
        const response=await likeservice.toogleLike(req.query.modelId,req.query.modelType,req.body.userId);
        return res.status(200).json({
            success:true,
            data:response,
            message:'Successfully toggled like',
            err:{}
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            data:{},
            message:'Something went wrong',
            err:error
        });
    }
}

module.exports={
    toogleLike
}

