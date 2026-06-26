
const express = require("express");

const cors = require("cors");

const dotenv = require("dotenv");

const bookRoutes = require("./routes/bookRoutes");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();


const PORT = process.env.PORT || 5000;

app.use(cors());

app.use(express.json());
app.get("/", (req, res) => {

  res.send("Library Backend Running");

});



app.use("/books", bookRoutes);



app.listen(PORT, () => {

  console.log(`Server Running On ${PORT}`);

});