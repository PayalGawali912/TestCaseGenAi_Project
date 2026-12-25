import mongoose from 'mongoose';

const brdSchema = new mongoose.Schema({
    projectName: {
        type: String,
        required: true
    },
    fileName: {
        type: String,
        required: true
    },
    extractedText: {
        type: String,
        required: true
    },
    uploadedAt: {
        type: Date,
        default: Date.now
    }
});

const BRD = mongoose.model('BRD', brdSchema);

export default BRD;