import User from "../../../models/User.js";

const email = async (req, res) => {

    const exist = await User.findOne({ email: req.body.email });
    if(exist) return res.status(400).json({ message: 'Already registered' });

    const code = Math.random().toString(36).slice(-6);

    try {

        await Verification.deleteMany({ email: req.body.email });
        await Verification.insertOne({ code: code, expiresAt: new Date(Date.now() + 10 * 60 * 1000), email: req.body.email  });
        
        const transporter = nodemailer.createTransport({  service: 'gmail', auth: { user: 'fayzievdalerjon4@gmail.com', pass: process.env.APP_PASS }  });
        
        await transporter.sendMail({
            from: '"Notes App" <fayzievdalerjon4@gmail.com>',
            to: req.body.email,
            subject: 'Verify your e-mail',
            text: `Your verification code is: ${code}\n\nSave it in secure.`
        });
        
        res.status(200).json({ message: 'Code sent to email' });
    
    } catch(err) { console.log(err); return res.status(500).json({ message: 'Internal server error' }) }
}

export default email;