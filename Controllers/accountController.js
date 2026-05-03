const db = require("../db");

// ✅ GET ALL ACCOUNTS
exports.getAllAccounts = (req, res) => {
  db.query("SELECT * FROM accountsservice", (err, results) => {
    if (err) return res.status(500).json(err);

    res.json({
      count: results.length,
      data: results
    });
  });
};

// ✅ GET ACCOUNT BY ID
exports.getAccountById = (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT * FROM accountsservice WHERE account_id = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json(err);

      if (results.length === 0) {
        return res.status(404).json({ message: "Account not found" });
      }

      res.json(results[0]);
    }
  );
};

// ✅ GET BALANCE
exports.getBalance = (req, res) => {
  const id = req.params.id;

  db.query(
    "SELECT account_id, balance FROM accountsservice WHERE account_id = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json(err);

      if (results.length === 0) {
        return res.status(404).json({ message: "Account not found" });
      }

      res.json(results[0]);
    }
  );
};

// ✅ CREATE ACCOUNT (NO AXIOS — WORKS NOW)
exports.createAccount = (req, res) => {
  const {
    account_id,
    customer_id,
    account_number,
    account_type,
    balance,
    status
  } = req.body;

  // 🔴 Validation
  if (!account_id || !customer_id || !account_number) {
    return res.status(400).json({
      message: "account_id, customer_id, account_number are required"
    });
  }

  const query = `
    INSERT INTO accountsservice
    (account_id, customer_id, account_number, account_type, balance, status)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      account_id,
      customer_id,
      account_number,
      account_type || "SAVINGS",
      balance || 0,
      status || "ACTIVE"
    ],
    (err, result) => {
      if (err) {
        console.log("❌ DB ERROR:", err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Account created successfully",
        inserted: result.affectedRows
      });
    }
  );
};

// ✅ UPDATE ACCOUNT (FULL UPDATE)
exports.updateAccount = (req, res) => {
  const id = req.params.id;
  const { account_number, account_type, balance, status } = req.body;

  const query = `
    UPDATE accountsservice
    SET account_number=?, account_type=?, balance=?, status=?
    WHERE account_id=?
  `;

  db.query(
    query,
    [account_number, account_type, balance, status, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Account updated successfully",
        updated: result.affectedRows
      });
    }
  );
};

// ✅ UPDATE STATUS (PATCH)
exports.updateStatus = (req, res) => {
  const id = req.params.id;
  const { status } = req.body;

  db.query(
    "UPDATE accountsservice SET status = ? WHERE account_id = ?",
    [status, id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Status updated successfully",
        updated: result.affectedRows
      });
    }
  );
};

// ✅ DELETE ACCOUNT
exports.deleteAccount = (req, res) => {
  const id = req.params.id;

  db.query(
    "DELETE FROM accountsservice WHERE account_id = ?",
    [id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Account deleted successfully",
        deleted: result.affectedRows
      });
    }
  );
};
