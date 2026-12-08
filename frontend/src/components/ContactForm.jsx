
import { useEffect, useState } from "react";

function ContactForm({ onSubmit, editingContact, onCancel }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (editingContact) {
            setName(editingContact.name);
            setEmail(editingContact.email);
            setPhone(editingContact.phone);
        } else {
            setName("");
            setEmail("");
            setPhone("");
        }
    }, [editingContact]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        const contactData = {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim()
        };

        setSubmitting(true);

        try {
            const success = await onSubmit(contactData);

            if (success) {
                setName("");
                setEmail("");
                setPhone("");
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="form-container">

            <h2>
                {editingContact ? "Update Contact" : "Add New Contact"}
            </h2>

            <form onSubmit={handleSubmit}>

                <label>Full Name</label>
                <input
                    type="text"
                    placeholder="Enter full name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    minLength="2"
                    maxLength="50"
                    required
                />

                <label>Email Address</label>
                <input
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label>Phone Number</label>
                <input
                    type="tel"
                    placeholder="Enter 10-digit phone number"
                    value={phone}
                    onChange={(event) => {
                        const digits = event.target.value.replace(/\D/g, "");
                        setPhone(digits.slice(0, 10));
                    }}
                    pattern="[0-9]{10}"
                    title="Enter exactly 10 digits"
                    required
                />

                <button type="submit" disabled={submitting}>
                    {submitting
                        ? "Please wait..."
                        : editingContact
                            ? "Update Contact"
                            : "Save Contact"}
                </button>

                {editingContact && (
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                        disabled={submitting}
                    >
                        Cancel
                    </button>
                )}

            </form>
        </div>
    );
}

export default ContactForm;
