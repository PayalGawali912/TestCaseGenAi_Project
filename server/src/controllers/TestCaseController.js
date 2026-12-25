
import TestCase from "../Model/TestCase.js";

// API 1: Create Test Case
// Method: POST
// Purpose: Save a new test case in MongoDB

export const createTestCase = async (req, res) => {
    try {
        const newTestCase = await TestCase.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Test case created successfully',
            data: newTestCase
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// API 2: Get All Test Cases
// Method: GET
// Purpose: Fetch all test cases from MongoDB

export const getAllTestCases = async (req, res) => {
    try {
        const testCases = await TestCase.find();

        res.status(200).json({
            success: true,
            data: testCases
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// API 3: Get Test Case By ID
// Method: GET
// Purpose: Fetch a single test case using its ID

export const getTestCaseById = async (req, res) => {
    try {
        const testCase = await TestCase.findById(req.params.id);

        if (!testCase) {
            return res.status(404).json({
                success: false,
                message: 'Test case not found'
            });
        }

        res.status(200).json({
            success: true,
            data: testCase
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// API 4: Update Test Case
// Method: PUT
// Purpose: Update an existing test case using its ID

export const updateTestCase = async (req, res) => {
    try {
        const updatedTestCase = await TestCase.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedTestCase) {
            return res.status(404).json({
                success: false,
                message: 'Test case not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Test case updated successfully',
            data: updatedTestCase
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// API 5: Delete Test Case
// Method: DELETE
// Purpose: Delete an existing test case using its ID

export const deleteTestCase = async (req, res) => {
    try {
        const deletedTestCase = await TestCase.findByIdAndDelete(
            req.params.id
        );

        if (!deletedTestCase) {
            return res.status(404).json({
                success: false,
                message: 'Test case not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Test case deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
