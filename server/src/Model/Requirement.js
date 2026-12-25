import mongoose from 'mongoose';

const requirementSchema = new mongoose.Schema({
    brdId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'BRD',
        required: true
    },
    requirementId: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    type: {
        type: String,
        enum: ['Functional', 'Non-Functional'],
        required: true
    },
    priority: {
        type: String,
        enum: ['High', 'Medium', 'Low'],
        default: 'Medium'
    }
}, { timestamps: true });

const Requirement = mongoose.model('Requirement', requirementSchema);

export default Requirement;