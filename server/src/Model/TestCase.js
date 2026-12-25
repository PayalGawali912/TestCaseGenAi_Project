
import mongoose from 'mongoose';

// TestCase Model
// Purpose: Store test cases generated from requirements

const testCaseSchema = new mongoose.Schema({

    brdId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'BRD',
        required: true
    },

    requirement: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Requirement',
        required: true
    },

    testCaseId: {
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

    testSteps: {
        type: String,
        required: true
    },

    testData: {
        type: String
    },

    expectedResult: {
        type: String,
        required: true
    },

    actualResult: {
        type: String
    },

    status: {
        type: String,
        enum: ['Not Run', 'Passed', 'Failed'],
        default: 'Not Run'
    }

}, { timestamps: true });

const TestCase = mongoose.model('TestCase', testCaseSchema);

export default TestCase;
