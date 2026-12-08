
function ContactCard({ contact, onEdit, onDelete }) {

    const initial = contact.name.charAt(0).toUpperCase();

    return (
        <div className="contact-card">

            <div className="contact-avatar">
                {initial}
            </div>

            <div className="contact-info">
                <h3>{contact.name}</h3>
                <p>{contact.email}</p>
                <p>{contact.phone}</p>
            </div>

            <div className="contact-actions">

                <button
                    className="edit-button"
                    onClick={() => onEdit(contact)}
                >
                    Edit
                </button>

                <button
                    className="delete-button"
                    onClick={() => onDelete(contact._id)}
                >
                    Delete
                </button>

            </div>

        </div>
    );
}

export default ContactCard;
