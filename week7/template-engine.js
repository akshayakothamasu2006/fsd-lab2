const express = require('express');

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index', {
        title: 'User Registration',
        user: null,
        error: null
    });
});

app.post('/register', (req, res) => {
    const { username, age } = req.body;

    let error = null;

    if (!username || username.length < 3) {
        error = 'Username must be at least 3 characters long.';
    } else if (!age || Number(age) < 18) {
        error = 'You must be at least 18 years old.';
    }

    if (error) {
        res.render('index', {
            title: 'Registration Failed',
            user: null,
            error: error
        });
    } else {
        res.render('index', {
            title: 'Registration Successful',
            user: username,
            error: null
        });
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});