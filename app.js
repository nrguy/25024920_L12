// Import the Express.js framework
const express = require('express');

//code for body-parser
const bodyParser = require('body-parser');
// Create an instance of the Express application. This app variable will be used to define routes and configure the server.
const app = express();

//Middleware to parse request bodies
app.use(bodyParser.urlencoded({ extended: true }));
// Specify the port for the server to listen on
const port = 3000;
app.set('view engine', 'ejs');

let expenses = [
    { id: 1, desc: "Chicken Rice", amount: 4.50 },
    { id: 2, desc: "Bus Fare", amount: 1.80 }
];

app.get('/', (req, res) => {
    res.render('index', { expenses: expenses });
});

app.get('/add', (req, res) => {
    res.render('addexpense');
});

app.post('/add', (req, res) => {
    const newExpense = {
        id: nextId++,
        desc: req.body.desc,
        amount: parseFloat(req.body.amount)
    };
    expenses.push(newExpense);
    res.redirect('/'); // Go back to home page
});

app.get('/edit/:id', (req, res) => {
    const expenseId = parseInt(req.params.id);
    const expenseToEdit = expenses.find(e => e.id === expenseId);
    
    if (expenseToEdit) {
        res.render('editexpense', { expense: expenseToEdit });
    } else {
        res.redirect('/');
    }
});

app.post('/edit/:id', (req, res) => {
    const expenseId = parseInt(req.params.id);
    const expenseIndex = expenses.findIndex(e => e.id === expenseId);
    
    if (expenseIndex !== -1) {
        expenses[expenseIndex].desc = req.body.desc;
        expenses[expenseIndex].amount = parseFloat(req.body.amount);
    }
    res.redirect('/');
});

app.post('/delete/:id', (req, res) => {
    const expenseId = parseInt(req.params.id);
    // Filter out the expense with the matching ID
    expenses = expenses.filter(e => e.id !== expenseId);
    res.redirect('/');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});