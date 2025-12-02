const CommentService=require("../services/comment-service");

const commentservice=new CommentService();

const createComment=async(req,res)=>{
    try {
        const response=await commentservice.createComment(req.query.modelId,req.query.modelType,req.body.userId,req.body.content);
        return res.status(200).json({
            success:true,
            data:response,
            message:'Successfully created a comment',
            err:{}
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success:false,
            data:{},
            message:'Something went wrong in creating a new comment',
            err:error
        })
    }
}

module.exports={
    createComment
}