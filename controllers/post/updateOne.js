import PostModel from "../../models/Post.js";

const updateOne = async (req, res) => {
    try {
        const postId = req.params.id
        await PostModel.updateOne({_id: postId}, 
        {
            title: req.body.title,
            text: req.body.text,
            imageUrl: req.body.imageUrl,
            user: req.userId,
            tags: req.body.tags
        })
        res.json({success: true})

    } catch(err) { console.log(err); return res.status(500).json({ message: 'Internal server error' }) }
}

export default updateOne;