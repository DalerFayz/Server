import PostModel from "../../models/Post.js";

const createOne = async (req, res) => {
   try {
        const doc = PostModel.insertOne({
            title: req.body.title,
            text: req.body.text,
            tags: req.body.tags,
            imageUrl: req.body.imageUrl,
            user: req.userId 
        });

        res.json(doc);

   } catch (err) { console.log(err); return res.status(500).json({ message: 'Internal server error' }) }
}

export default createOne;