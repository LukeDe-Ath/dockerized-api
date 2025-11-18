// db.js initialises the database

const Database = require("better-sqlite3");

// Connect to DB
const db = new Database("database/database.db");

module.exports = db;