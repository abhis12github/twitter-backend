const {HashTagRepository} = require("../repository/index");
const {TweetRepository} = require("../repository/index");


class TweetService{
    constructor(){
        this.tweetRepository=new TweetRepository();
        this.hashtagRepository=new HashTagRepository();
    }

    async create(data){
        const content=data.content;
        const tags=content.match(/#[a-zA-Z0-9_]+/g).map((tag)=>tag.substring(1).toLowerCase());
        const tweet=await this.tweetRepository.create(data);
        const alreadyPresentTags=await this.hashtagRepository.getByName(tags);
        let titleOfPresentTags=alreadyPresentTags.map((tag)=>tag.title);
        let newTags=tags.filter(tag=>!titleOfPresentTags.includes(tag));
        newTags=newTags.map((tag)=>{
            return {
                title:tag,
                tweets:[tweet.id]
            }
        });
        await this.hashtagRepository.bulkCreate(newTags);
        alreadyPresentTags.forEach((tag)=>{
            console.log(tag.tweets);
            tag.tweets.push(tweet.id);
            tag.save();
        });

        return tweet;
    }

    async get(tweetId){
        try {
            const tweet=await this.tweetRepository.getTweetWithComments(tweetId);
            return tweet;
        } catch (error) {
            console.log(error);
        }
    }


} 

module.exports=TweetService;