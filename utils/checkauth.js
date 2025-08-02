import jwt from 'jsonwebtoken'
import errorReq from '../error.js'

const auth = (req, res, next) => {
   const token = (req.headers.authorization || '').replace(/Bearer\s?/, '')
   if(token) {
    
    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded._id;
        next();

    } catch(err) { errorReq(500, 'Internal server error') }

   } else { errorReq(403, 'Forbidden') }
}

export default auth;