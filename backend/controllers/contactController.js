
const Contact = require("../models/Contact");

// 1. Get all contacts
const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find();

        res.status(200).json({
            success: true,
            data: contacts
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

 // 2. Create a new contact
const createContact = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        const newContact = await Contact.create({
            name,
            email,
            phone
        });

        res.status(201).json({
            success: true,
            message: "Contact created successfully",
            data: newContact
        });

    } catch (error) {

        // Handle duplicate email
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This email address is already registered"
            });
        }

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Update a contact
const updateContact = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedContact = await Contact.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedContact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Contact updated successfully",
            data: updatedContact
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This email address is already used by another contact"
            });
        }

        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// 4. Delete a contact
const deleteContact = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedContact = await Contact.findByIdAndDelete(id);

        if (!deletedContact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Contact deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getContacts,
    createContact,
    updateContact,
    deleteContact
};
