const CommentRepository=require("../repository/comment-repository");
const TweetRepository = require("../repository/tweet-repository");

class CommentService{
    constructor(){
        this.commentRepository=new CommentRepository();
        this.tweetRepository=new TweetRepository();
    }

    async createComment(modelId,modelType,userId,content){
        if(modelType=='Tweet'){
            var commentable=await this.tweetRepository.get(modelId);
        }else if(modelType=='Comment'){
            var commentable=await this.commentRepository.get(modelId);
        }else{
            console.log("Invalid model type");
        }

        const newComment=await this.commentRepository.create({
            content:content,
            userId:userId,
            onModel:modelType,
            commentable:modelId,
            comments:[]
        });

        commentable.comments.push(newComment);
        await commentable.save();

        return newComment;
    }
}

module.exports=CommentService;