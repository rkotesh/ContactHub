
import axios from "axios";

// Backend API address
const API_URL = import.meta.env.VITE_API_URL;

// Get all contacts
export const getContacts = async () => {
    const response = await axios.get(API_URL);
    return response.data.data;
};

// Create a contact
export const createContact = async (contactData) => {
    const response = await axios.post(API_URL, contactData);
    return response.data.data;
};

// Update a contact
export const updateContact = async (id, contactData) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        contactData
    );

    return response.data.data;
};

// Delete a contact
export const deleteContact = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};
