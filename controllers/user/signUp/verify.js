import errorReq from '../../../error.js';
import Verification from '../../../models/Verification.js';

const verify = async (req, res) => {
    const record = await Verification.findOne({ code: req.body.code });
    if(!record) errorReq(400, 'Code invalid or expires');
}

export default verify;