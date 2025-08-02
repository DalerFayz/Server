import mongoose from 'mongoose'


const PostModel = new mongoose.Schema({
    title: {type: String, required: true},
    text: {type: String, required: true},
    tags: {
        type: Array,
        default: []
    },
    imageUrl: String,
    viewsCount: {
        type: Number, // views count in default is zero
        default: 0
    },
    user: {        
        type: mongoose.Schema.Types.ObjectId, // Network in 2 models
        ref: 'UserModel',
        required: true,
    },
})



export default mongoose.model('PostModel', PostModel)