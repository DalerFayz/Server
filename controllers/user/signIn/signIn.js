import User from "../../../models/User.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const signIn = async (req, res) => {

    const user = await User.findOne({ email: req.body.email });
    if(!user) return res.status(400).json({ message: 'Uncorrect email or password' });

    const validPass = await bcrypt.compare(req.body.password, user.doc.passwordHash);
    if(!validPass) return res.status(400).json({ message: 'Uncorrect email or password' });

    try {

        const token = jwt.sign({ id: user.doc._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
        res.json({ token });

    } catch (error) { console.log(err); return res.status(500).json({ message: 'Internal server error' }) }
    
    
}

export default signIn;