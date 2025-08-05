import errorReq from "../../error.js";
import PostModel from "../../models/Post.js";

const removeOne = async (req, res) => {
    try {

        const doc = await PostModel.findOneAndDelete( { _id: req.params.id }, { delete: true } );

        if (!doc) return res.status(404).json({ message: 'Not found' });

        res.json(doc);

    } catch (err) { console.log(err); return res.status(500).json({ message: 'Internal server error' }) }
}

export default removeOne;