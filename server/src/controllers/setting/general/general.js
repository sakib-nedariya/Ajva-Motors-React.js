const db = require("../../../connection/db");

const getGeneralById = (req, res) => {
  const id = req.params.id;

  const query = "SELECT * FROM general_setting WHERE id = ?";

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching brand by ID:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results[0]);
  });
};

const getGeneral = (req, res) => {

  const query = "SELECT favicon,logo FROM general_setting ";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching brand by ID:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results[0]);
  });
};

const updateGeneral = async (req, res) => {
  const id = req.params.id;
  const { email, contact_number, username, password, currentLogo, currentFavicon } = req.body;
  const logo = req.files?.logo?.[0]?.filename || currentLogo;
  const favicon = req.files?.favicon?.[0]?.filename || currentFavicon;

  // if (!email || !contact_number || !username) {
  //   return res.status(400).json({ error: "Email, contact number, and username are required" });
  // }

  const query = `
        UPDATE general_setting 
        SET email = ?, contact_number = ?, logo = ?, favicon = ?, username = ?, password = ?
        WHERE id = ?
    `;
  const values = [email, contact_number, logo, favicon, username, password, id];

  db.query(query, values, (err) => {
    if (err) {
      console.error("Error updating general setting:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json({ message: "General setting updated successfully" });
  });
};


module.exports = {
  getGeneral,
  getGeneralById,
  updateGeneral,
};
