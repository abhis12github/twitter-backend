const {LikeRepository, TweetRepository}=require("../repository/index");

class LikeService{
    constructor(){
        this.likeRepository=new LikeRepository();
        this.tweetRepository=new TweetRepository();
    }

    async toogleLike(modelId,modelType,userId){
        if(modelType=='Tweet'){
            var likeable=await this.tweetRepository.find(modelId);
        }else if(modelType=='Comment'){
        
        }else{ 
            throw new Error('Unknown model type');
        }

        const exists=await this.likeRepository.findByUserAndLikeable({
            user:userId,
            onModel:modelType,
            likeable:modelId
        });
        console.log(exists);

        if(exists){
            likeable.likes.pull(exists.id);
            await likeable.save();
            await this.likeRepository.destroy(exists.id);
            var isRemoved=true;

        }else{
            const newLike=await this.likeRepository.create({
                user:userId,
                onModel:modelType,
                likeable:modelId
            });
            likeable.likes.push(newLike);
            await likeable.save();

            var isRemoved=false;
        }
        return isRemoved;
    }
}

module.exports=LikeService;