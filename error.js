export function errorReq(sta, text, err, req, res) {

    if(err) console.log(err);

    return res.status(sta).json({ message: text });

}