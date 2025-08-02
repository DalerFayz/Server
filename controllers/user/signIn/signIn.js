import User from "../../../models/User.js";
import bcrypt from 'bcrypt';
import errorReq from "../../../error.js";
import jwt from 'jsonwebtoken';

const signIn = async (req, res) => {

    const user = await User.findOne({ email: req.body.email });
    if(!user) errorReq(404, 'Not found');

    const validPass = await bcrypt.compare(req.body.password, user.doc.passwordHash);
    if(!validPass) errorReq(404, 'Not found');

    try {

        const token = jwt.sign({ id: user.doc._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
        res.json({ token });

    } catch (error) { errorReq(500, 'Internal server error') }
    
    
}

export default signIn;