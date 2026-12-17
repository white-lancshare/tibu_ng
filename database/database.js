const mongoose = require("mongoose");
const URI = process.env.MONGO_URI

mongoose
    .connect(URI)
    .then(() => {
        console.log("Database Connected Successfully")
    })
    .catch((error) => {
        console.log("Failed to connect to Database: ", error.message)
    });