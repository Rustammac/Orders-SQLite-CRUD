const path = require('path');
const Database = require('better-sqlite3');
const { ORDER_STATUSES, DEFAULT_STATUS } = require('./constants');

const db = new Database(path.join(__dirname, 'orders.db'));

const statusList = ORDER_STATUSES.map((status) => `'${status}'`).join(', ');

db.exec(`
    CREATE TABLE IF NOT EXISTS orders (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_name TEXT NOT NULL,
        total_amount  REAL NOT NULL CHECK (total_amount >= 0),
        status        TEXT NOT NULL DEFAULT '${DEFAULT_STATUS}'
                      CHECK (status IN (${statusList})),
        created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

module.exports = db;