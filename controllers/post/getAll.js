import PostModel from "../../models/Post.js";
import errorReq from "../../error.js";

const getAll = async (req, res) => {
    try {

        const posts = await PostModel.find().populate('User').exec();
        res.json(posts);

    } catch (err) { errorReq(500, 'Internal server error') } 
}

export default getAll;