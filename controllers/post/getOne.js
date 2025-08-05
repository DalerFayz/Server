import PostModel from "../../models/Post.js";

const getOne = async (req, res) => {
    try {
        const postId = req.params.id;

        const doc = await PostModel.findOneAndUpdate( { _id: postId }, { $inc: { viewsCount: 1 } }, { new: true } );

        if (!doc) return res.status(404).json({ message: 'Not found' });

        res.json(doc);

    } catch (err) { return res.status(500).json({ message: 'Internal server error' }) }
};

export default getOne;