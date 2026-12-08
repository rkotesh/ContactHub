import { useEffect, useState } from "react";

import ContactForm from "./components/ContactForm.jsx";
import ContactList from "./components/ContactList.jsx";

import {
    getContacts,
    createContact,
    updateContact,
    deleteContact
} from "../services/contactService.js";

import "./App.css";

function App() {

    const [contacts, setContacts] = useState([]);
    const [editingContact, setEditingContact] = useState(null);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load contacts when the application starts
    const fetchContacts = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getContacts();
            setContacts(data);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to load contacts. Check your backend."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    // Add or update a contact
    
const handleFormSubmit = async (contactData) => {
    try {
        setError("");

        if (editingContact) {
            await updateContact(editingContact._id, contactData);
            setEditingContact(null);
        } else {
            await createContact(contactData);
        }

        await fetchContacts();

        return true;

    } catch (error) {
        setError(
            error.response?.data?.message ||
            "Unable to save contact."
        );

        return false;
    }
};


    // Select a contact for editing
    const handleEdit = (contact) => {
        setEditingContact(contact);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Cancel editing
    const handleCancel = () => {
        setEditingContact(null);
    };

    // Delete a contact
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this contact?"
        );

        if (!confirmed) return;

        try {
            setError("");

            await deleteContact(id);
            await fetchContacts();

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to delete contact."
            );
        }
    };

    // Search contacts by name
    const filteredContacts = contacts.filter((contact) =>
        contact.name.toLowerCase().includes(search.toLowerCase())
    );

       
return (
    <div className="app-container">

        <header className="header">
            <div>
                <h1>ContactHub</h1>
                <p>Manage all your contacts in one place</p>
            </div>

            <div className="header-status">
                <span className="status-dot"></span>
                System Online
            </div>
        </header>

        <main className="main-content">

            <section className="dashboard-stats">

                <div className="stat-card">
                    <span>Total Contacts</span>
                    <h2>{contacts.length}</h2>
                    <p>Saved in your database</p>
                </div>

                <div className="stat-card">
                    <span>Search Results</span>
                    <h2>{filteredContacts.length}</h2>
                    <p>Matching contacts</p>
                </div>

                <div className="stat-card">
                    <span>System Status</span>
                    <h2 className="online-text">Online</h2>
                    <p>Connected to your backend</p>
                </div>

            </section>

            <div className="dashboard-layout">

                <section className="form-section">
                    <ContactForm
                        onSubmit={handleFormSubmit}
                        editingContact={editingContact}
                        onCancel={handleCancel}
                    />
                </section>

                <section className="contacts-section">

                    <div className="section-heading">
                        <div>
                            <h2>My Contacts</h2>
                            <p>View and manage your saved contacts</p>
                        </div>
                    </div>

                    <div className="search-wrapper">
                        <span>⌕</span>

                        <input
                            className="search-input"
                            type="text"
                            placeholder="Search by contact name..."
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                        />
                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    {loading ? (
                        <p className="loading-message">
                            Loading contacts...
                        </p>
                    ) : (
                        <ContactList
                            contacts={filteredContacts}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    )}

                </section>

            </div>

        </main>

        <footer className="footer">
            ContactHub © 2026 | Built with MERN Stack
        </footer>

    </div>
);

}

export default App;
