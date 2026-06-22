
const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  db.query("SELECT * FROM users WHERE username = ? AND password = ?", [username, password], (err, results) => {
    if (err) return res.status(500).send(err);
    if (results.length > 0) {
      res.send({ success: true, user: results[0] });
    } else {
      res.status(401).send({ success: false, message: "Invalid login" });
    }
  });
});

module.exports = router;
