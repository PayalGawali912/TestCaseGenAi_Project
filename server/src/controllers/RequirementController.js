import Requirement from "../Model/Requirement.js";
// API 1: Create Requirement
// Method: POST
// Purpose: Save a new requirement in MongoDB

export const createRequirement = async (req, res) => {
    try {
        const newRequirement = await Requirement.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Requirement created successfully',
            data: newRequirement
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// API 2: Get All Requirements
// Method: GET
// Purpose: Fetch all requirements from MongoDB

export const getAllRequirements = async (req, res) => {
    try {
        const requirements = await Requirement.find();

        res.status(200).json({
            success: true,
            data: requirements
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// API 3: Get Requirement By ID
// Method: GET
// Purpose: Fetch a single requirement using its ID

export const getRequirementById = async (req, res) => {
    try {
        const requirement = await Requirement.findById(req.params.id);

        if (!requirement) {
            return res.status(404).json({
                success: false,
                message: 'Requirement not found'
            });
        }

        res.status(200).json({
            success: true,
            data: requirement
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// API 4: Update Requirement
// Method: PUT
// Purpose: Update an existing requirement using its ID

export const updateRequirement = async (req, res) => {
    try {
        const updatedRequirement = await Requirement.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedRequirement) {
            return res.status(404).json({
                success: false,
                message: 'Requirement not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Requirement updated successfully',
            data: updatedRequirement
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// API 5: Delete Requirement
// Method: DELETE
// Purpose: Delete an existing requirement using its ID

export const deleteRequirement = async (req, res) => {
    try {
        const deletedRequirement = await Requirement.findByIdAndDelete(
            req.params.id
        );

        if (!deletedRequirement) {
            return res.status(404).json({
                success: false,
                message: 'Requirement not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Requirement deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};