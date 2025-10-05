const db = require("../../../connection/db");

const getSocial = (req, res) => {

  const query = "SELECT * FROM social_links";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching Social by id:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results[0]);
  });
};

const getSocialById = (req, res) => {
  const id = req.params.id;

  const query = "SELECT * FROM social_links WHERE id = ?";

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching brand by ID:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results[0]);
  });
};

const updateSocial = (req, res) => {
  const id = req.params.id;
  const {
    facebook_link,
    twitter_link,
    instagram_link,
    linkedin_link,
    youtube_link,
    whatsapp_link,
  } = req.body;

  const query = `
    UPDATE social_links 
    SET facebook_link = ?, 
        twitter_link = ?, 
        instagram_link = ?, 
        linkedin_link = ?, 
        youtube_link = ?,
        whatsapp_link = ?
    WHERE id = ?
  `;

  const values = [
    facebook_link,
    twitter_link,
    instagram_link,
    linkedin_link,
    youtube_link,
    whatsapp_link,
    id,
  ];

  db.query(query, values, (err, results) => {
    if (err) {
      console.error("Error updating social links:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json({ message: "Social links updated successfully" });
  });
};

module.exports = {
  getSocial,
  getSocialById,
  updateSocial,
};
