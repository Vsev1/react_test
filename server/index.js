const express = require('express');
const cors = require('cors');
const path = require('path');
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/authRoutes"));
app.use("/users", require("./routes/userRoutes"));

const mongoose = require("mongoose");
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(5000, () => {
            console.log("SERVER STARTED");
        });
    });

app.use(express.static(path.join(__dirname, '../client')));

// app.get('*', (req, res) => {
//     res.sendFile(path.join(__dirname, '../client/index.html'));
// });

app.listen(5000, () => {
    console.log('Server started on port 5000');
});