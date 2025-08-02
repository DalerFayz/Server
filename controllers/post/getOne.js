import errorReq from "../../error.js";
import PostModel from "../../models/Post.js";

const getOne = async (req, res) => {
    try {
        const postId = req.params.id;

        const doc = await PostModel.findOneAndUpdate( { _id: postId }, { $inc: { viewsCount: 1 } }, { new: true } );

        if (!doc) errorReq(404, 'Not found');

        res.json(doc);

    } catch (err) { errorReq(500, 'Internal server error') }
};

export default getOne;