
require("dotenv").config();

const mongoose = require("mongoose");

const mongoURL = process.env.MONGO_URL;

mongoose.connect(mongoURL)
    .then(() => {
        console.log("MongoDB Connection Successful");
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });

module.exports = mongoose;