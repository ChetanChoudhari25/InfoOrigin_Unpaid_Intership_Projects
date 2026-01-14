const db = require("../db/database");

module.exports = {
  runQuery: async (query, params = []) => {
    try {
      // console.log("Model: Executing DB query (Promise-based):", query, "with params:", params);
      const [rows] = await db.query(query, params);
      // console.log("Model: DB query successful. Rows returned:", rows ? rows.length : 0);
      return rows; // Return only the rows (data)
    } catch (err) {
      // console.error("Model: Database query ERROR (Promise-based):", err);
      throw err;
    }
  },
};

