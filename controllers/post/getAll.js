import PostModel from "../../models/Post.js";


const getAll = async (req, res) => {
    try {

        const posts = await PostModel.find().populate('User').exec();
        res.json(posts);

    } catch (err) { console.log(err); return res.status(500).json({ message: 'Internal server error' }) } 
}

export default getAll;