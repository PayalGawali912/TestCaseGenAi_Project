import BRD from "../Model/BRD.js";

export const createBRD = async (req, res) => {
    try {
        const { projectName, fileName, extractedText } = req.body;

        const newBRD = await BRD.create({
            projectName,
            fileName,
            extractedText
        });

        res.status(201).json({
            success: true,
            message: 'BRD saved successfully',
            data: newBRD
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getAllBRDs = async (req, res) => {
    try {
        const brds = await BRD.find();

        res.status(200).json({
            success: true,
            data: brds
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// API 3: Get BRD By ID
// Method: GET
// Purpose: Fetch a single BRD document using its MongoDB ID

export const getBRDById = async (req, res) => {
    try {
        const brd = await BRD.findById(req.params.id);

        if (!brd) {
            return res.status(404).json({
                success: false,
                message: 'BRD not found'
            });
        }

        res.status(200).json({
            success: true,
            data: brd
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
// API 4: Update BRD
// Method: PUT
// Purpose: Update BRD document details using ID

export const updateBRD = async (req, res) => {
    try {
        const updatedBRD = await BRD.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedBRD) {
            return res.status(404).json({
                success: false,
                message: 'BRD not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'BRD updated successfully',
            data: updatedBRD
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// API 5: Delete BRD
// Method: DELETE
// Purpose: Delete a BRD document using its MongoDB ID

export const deleteBRD = async (req, res) => {
    try {
        const deletedBRD = await BRD.findByIdAndDelete(req.params.id);

        if (!deletedBRD) {
            return res.status(404).json({
                success: false,
                message: 'BRD not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'BRD deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};