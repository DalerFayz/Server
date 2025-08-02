import mongoose from 'mongoose';

const verificationSchema = new mongoose.Schema({
    code: { type: String, required: true },
    expiresAt: { type: Date, reqiored: true }
})

export default mongoose.model('Verification', verificationSchema);