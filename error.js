
export default function errorReq(sta, text, req, res) {

    if(err) console.log(err);

    return res.status(sta).json({ message: text });

}
