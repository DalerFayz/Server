import errorReq from "../../error.js";
import PostModel from "../../models/Post.js";

const removeOne = async (req, res) => {
    try {

        const doc = await PostModel.findOneAndDelete( { _id: req.params.id }, { delete: true } );

        if (!doc) errorReq(404, 'Not found');

        res.json(doc);

    } catch (err) { errorReq(500, 'Internal server error') }
}

export default removeOne;