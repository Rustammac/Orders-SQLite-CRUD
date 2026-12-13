const express = require('express');
const orders = require('../repositories/orders.repository');
const { ORDER_STATUSES } = require('../constants');

const router = express.Router();


function sendError(res, code, message) {
    return res.status(code).json({ error: message });
}

function isValidStatus(status) {
    return ORDER_STATUSES.includes(status);
}

const STATUS_ERROR = `Неизвестный статус. Допустимые значения: ${ORDER_STATUSES.join(', ')}`;

function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}

router.get('/', (req, res) => {
    const { status } = req.query;

    if (status !== undefined && !isValidStatus(status)) {
        return sendError(res, 400, STATUS_ERROR);
    }

    res.json(orders.getAll(status));
});


router.get('/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
        return sendError(res, 400, 'Некорректный id заказа');
    }

    const order = orders.getById(id);
    if (!order) {
        return sendError(res, 404, 'Заказ не найден');
    }

    res.json(order);
});


router.post('/', (req, res) => {
    const { customer_name, total_amount, status } = req.body ?? {};

    if (typeof customer_name !== 'string' || customer_name.trim() === '') {
        return sendError(res, 400, 'Поле customer_name обязательно и не может быть пустым');
    }
    if (typeof total_amount !== 'number' || !Number.isFinite(total_amount) || total_amount < 0) {
        return sendError(res, 400, 'Поле total_amount должно быть числом не меньше 0');
    }
    if (status !== undefined && !isValidStatus(status)) {
        return sendError(res, 400, STATUS_ERROR);
    }

    const created = orders.create({
        customerName: customer_name.trim(),
        totalAmount: total_amount,
        status,
    });

    res.status(201).json(created);
});

router.patch('/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
        return sendError(res, 400, 'Некорректный id заказа');
    }

    const { status } = req.body ?? {};
    if (!isValidStatus(status)) {
        return sendError(res, 400, STATUS_ERROR);
    }

    const updated = orders.updateStatus(id, status);
    if (!updated) {
        return sendError(res, 404, 'Заказ не найден');
    }

    res.json(updated);
});


router.delete('/:id', (req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
        return sendError(res, 400, 'Некорректный id заказа');
    }

    if (!orders.remove(id)) {
        return sendError(res, 404, 'Заказ не найден');
    }

    res.status(204).end();
});

module.exports = router;