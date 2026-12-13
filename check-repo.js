const orders = require('./repositories/orders.repository');

const created = orders.create({ customerName: 'Иван Петров', totalAmount: 1500.5 });
console.log('create:', created);

console.log('getById:', orders.getById(created.id));
console.log('getById (нет такого):', orders.getById(99999));

console.log('updateStatus:', orders.updateStatus(created.id, 'paid'));
console.log('updateStatus (нет такого):', orders.updateStatus(99999, 'paid'));

console.log('getAll("paid"):', orders.getAll('paid'));
console.log('getAll():', orders.getAll());

console.log('remove:', orders.remove(created.id));
console.log('remove повторно:', orders.remove(created.id));