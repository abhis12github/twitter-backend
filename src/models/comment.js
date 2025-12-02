const mongoose = require('mongoose');
const commentSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:'User'
    },
    onModel:{
        type:String,
        required:true,
        enum:['Tweet','Comment']
    },
    commentable:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        refPath:'onModel'
    },
    comments:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:'Comment'
        }
    ]

    //The likes can also be kept to keep an acoount of the likes on a comment, but they can also be directly fetched from the likes model, as they have the comment id.
    // likes:[
    //     {
    //         type:mongoose.Schema.Types.ObjectId,
    //         ref:'Like'
    //     }
    // ]
}, { timestamps: true });

const Comment = mongoose.model('Comment', commentSchema);
module.exports = Comment;  