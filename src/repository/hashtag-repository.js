const HashTag=require("../models/hashtags");

class HashTagRepository{
    async create(data){
        try {
            const tag=await HashTag.create(data);
            return tag;
        } catch (error) {
            console.log(error);
        }
    }

    async bulkCreate(data){
        try {
            const response=await HashTag.insertMany(data);
            return response;
        } catch (error) {
            console.log(error);
        }  
    }

    async get(id){
        try {
            const tag=await HashTag.findById(id);
            return tag;
        } catch (error) {
            console.log(error);
        }
    }

    async destroy(id){
        try {
            const response=await HashTag.findByIdAndDelete(id);
            return response;
        } catch (error) {
            console.log(error);
        }
    }

    async getByName(titleList){
        try {
            const tags=await HashTag.find({
                title:titleList
            });
            return tags;
        } catch (error) {
            console.log(error);   
        }
    }

}

module.exports=HashTagRepository;