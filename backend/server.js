const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
// load the .env file that lives next to this server.js file
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/workout", require("./routes/workout"));
app.use("/api/user", require("./routes/user"));
app.use("/api/admin", require("./routes/admin"));

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err=> console.log(err));

app.listen(5000, ()=> console.log("Server running"));