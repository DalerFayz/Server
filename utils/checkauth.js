import jwt from 'jsonwebtoken'


const auth = (req, res, next) => {
   const token = (req.headers.authorization || '').replace(/Bearer\s?/, '')
   if(token) {
    
    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded._id;
        next();

    } catch(err) { console.log(err); return res.status(500).json({ message: 'Internal server error' }) }

   } else { return res.status(401).json({ message: 'Unauthorized' }) }
}

export default auth;