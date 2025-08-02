import jwt from 'jsonwebtoken';
import User from '../../../models/User.js';
import bcrypt from 'bcrypt';

export async function complete(req, res) {

    const exist = await User.findOne({email: req.body.email});
    if(exist) return res.status(400).json({ message: 'Uncorrect email or password' });

    const hash = await bcrypt.hash(req.body.password, await bcrypt.genSalt(10));

    const user = await User.create({
        email: req.body.email, 
        fullName: req.body.name,
        avatarUrl: req.body.avatarUrl,
        password: hash
    });

    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '30d'});

    res.json({ message: 'User registered' , token});
}