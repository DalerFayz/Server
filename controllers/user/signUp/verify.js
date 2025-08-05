import Verification from '../../../models/Verification.js';

const verify = async (req, res) => {
    const record = await Verification.findOne({ code: req.body.code });
    if(!record) return res.status(400).json({ message: 'Uncorrect code' });
}

export default verify;