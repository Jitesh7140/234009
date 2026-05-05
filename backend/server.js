const express = require('express');
const app = express();
const port = 5000;

// Middleware to parse body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/test', (req, res) => {
    console.log(req.body);
    res.send(req.body.text); // always send a response
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});