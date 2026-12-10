
const express = require('express');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.post('/calculate', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (
        !req.body.weight ||
        !req.body.height ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
            <h1>Invalid input</h1>
            <p>Please provide valid weight and height values.</p>
            <a href="/">Go back</a>
        `);
    }

    const heightInMeters = height / 100;

    const bmi = weight / (heightInMeters * heightInMeters);

    let category;

    if (bmi < 18.5) {
        category = 'Underweight';
        colorClass = 'underweight';
    } else if (bmi < 24.9) {
        category = 'Normal weight';
        colorClass = 'normal';
    } else if (bmi < 29.9) {
        category = 'Overweight';
        colorClass = 'warning';
    } else {
        category = 'Obesity';
        colorClass = 'danger';
    }


    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BMI Result</title>
        <link rel="stylesheet" href="/style.css">
    </head>

    <body class="result ${colorClass}">

        <div class="container">

            <h1>Your BMI Result</h1>

            <p class="bmi-value">${bmi.toFixed(1)}</p>

            <p class="result-category">${category}</p>

            <a href="/">Calculate again</a>

        </div>

    </body>
    </html>
`);

});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
