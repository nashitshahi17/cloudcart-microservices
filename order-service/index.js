const express = require('express');

const app = express();

app.get('/orders', (req, res) => {
    res.json([
        {
            orderId: 101,
            user: 'Nashit',
            product: 'Laptop',
            quantity: 1
        },
        {
            orderId: 102,
            user: 'Ali',
            product: 'Phone',
            quantity: 2
        }
    ]);
});

app.listen(3003, () => {
    console.log('Order service running on port 3003');
});