import User from "../../../models/User.js"; 
import errorReq from "../../../error.js";

const authMe = async (req, res) => {
    try {

        const user = await User.findOne({ _id: req.params.id });
        if(!user) { errorReq(404, 'Not found') }

        res.json({ user: user.doc });

    } catch(err) { errorReq(500, 'Internal server error') }
}

export default authMe;