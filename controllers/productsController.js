// controllers handle the logic

const db = require("../db");

// Helper function: returns undefined if NaN
function parseNumber(param) {
  if (param === undefined) return undefined;
  const n = Number(param);
  return Number.isNaN(n) ? undefined : n;
}

exports.getProducts = (req, res) => {
  const id = parseNumber(req.query.id);
  const maxPrice = parseNumber(req.query.maxPrice);
  const limit = parseNumber(req.query.limit);
  const category = req.query.category;

  let sql = "SELECT * FROM products WHERE 1=1";
  const params = {};

  if (id !== undefined) {
    sql += " AND id = @id";
    params.id = id;
  }

  if (maxPrice !== undefined) {
    sql += " AND price <= @maxPrice";
    params.maxPrice = maxPrice;
  }

  if (category) {
    sql += " AND category = @category";
    params.category = category;
  }

  if (limit) {
    sql += " LIMIT @limit";
    params.limit = limit;
  }

  const stmt = db.prepare(sql);
  const products = stmt.all(params);

  res.json(products);
};
