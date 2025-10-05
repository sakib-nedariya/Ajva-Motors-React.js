const db = require("../../connection/db");

const getContact = (req, res) => {
    const query = "SELECT * FROM contact_form";
    db.query(query, (err, results) => {
        if (err) {
            console.error("Error fetching brand:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.status(200).json(results);
    });
};

const addContact = (req, res) => {
    try {

        const { name, email, mobile_no, message } = req.body
        if (!name || !email || !mobile_no || !message) {
            return res.status(400).json({ error: "All fields are required" });
        }
        const q = "INSERT INTO contact_form (name, email, mobile_no,message) VALUES (?, ?, ?, ?)"

        const values = [name, email, mobile_no, message]

        db.query(q, values, (err, data) => {
            if (err) {
                return res.status(500)
            } return res.json(data)
        })

    } catch (error) {
        console.log(error)
    }
}

const deleteContact = (req, res) => {
    const id = req.params.id;

    const sql = "DELETE FROM contact_form WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error('Error deleting Contact:', err);
            return res.status(500).json({ error: 'Failed to delete Contact' });
        }
        res.status(200).json({ message: 'Blog Category deleted successfully' });
    });
};

const updateContactStatus = (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const query = "UPDATE contact_form SET status = ? WHERE id = ?";

    db.query(query, [status, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error updating status",
            });
        }
        return res.json({
            message: "Status updated!"
        });
    });
};
module.exports = {
    addContact,
    getContact,
    deleteContact,
    updateContactStatus
};