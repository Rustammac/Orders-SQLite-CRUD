const db = require('../db');
const { DEFAULT_STATUS } = require('../constants');

const COLUMNS = 'id, customer_name, total_amount, status, created_at';

const selectAllStmt = db.prepare(`SELECT ${COLUMNS} FROM orders ORDER BY id`);
const selectByStatusStmt = db.prepare(`SELECT ${COLUMNS} FROM orders WHERE status = ? ORDER BY id`);
const selectByIdStmt = db.prepare(`SELECT ${COLUMNS} FROM orders WHERE id = ?`);
const insertStmt = db.prepare('INSERT INTO orders (customer_name, total_amount, status) VALUES (?, ?, ?)');
const updateStatusStmt = db.prepare('UPDATE orders SET status = ? WHERE id = ?');
const deleteStmt = db.prepare('DELETE FROM orders WHERE id = ?');

function getAll(status) {
    return status ? selectByStatusStmt.all(status) : selectAllStmt.all();
}

function getById(id) {
    return selectByIdStmt.get(id);
}

function create({ customerName, totalAmount, status = DEFAULT_STATUS }) {
    const info = insertStmt.run(customerName, totalAmount, status);
    return getById(Number(info.lastInsertRowid));
}

function updateStatus(id, status) {
    const info = updateStatusStmt.run(status, id);
    return info.changes === 0 ? null : getById(id);
}

function remove(id) {
    return deleteStmt.run(id).changes > 0;
}

module.exports = { getAll, getById, create, updateStatus, remove };