const Tweet=require("../models/tweet");
const CrudRepository=require("./crud-repository");

class TweetRepository extends CrudRepository{

    constructor(){
        super(Tweet)
    }

    async create(data){
        try {
            const tweet=await Tweet.create(data);
            return tweet;
        } catch (error) {
            console.log(error);
        }
    }

    // lean() converts mongoose object to JS objects.
    async getTweetWithComments(id){
        try {
            const tweetwithcomments=await Tweet.findById(id).populate({path:'comments'}).lean();
            return tweetwithcomments;
        } catch (error) {
            console.log(error);
        }

    }

    async getAll(offset,limit){
        try {
            const tweets=await Tweet.find().skip(offset).limit(limit);
            return tweets;
        } catch (error) {
            console.log(error);
        }
    }

    async find(id){
        try {
            const tweet=await Tweet.findById(id).populate({path:'likes'});
            return tweet;
        } catch (error) {
            console.log(error);
        }
    }

    // .skip() -- for Offset 
    // .limit() -- for limit

}

module.exports=TweetRepository;