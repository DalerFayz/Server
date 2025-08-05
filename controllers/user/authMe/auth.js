import User from "../../../models/User.js"; 

const authMe = async (req, res) => {
    try {

        const user = await User.findOne({ _id: req.params.id });
        if(!user) return res.status(400).json({ message: 'Not found' });

        res.json({ user: user.doc });

    } catch(err) { console.log(err); return res.status(500).json({ message: 'Internal server error' }) }
}

export default authMe;