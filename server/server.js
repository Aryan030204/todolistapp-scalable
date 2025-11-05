const express =require("express");
const dotenv =require("dotenv");
const cors =require("cors");
const connectDB  = require("./config/db.js");
const authRoutes = require("./routes/authRoutes.js");
const todoRoutes = require("./routes/taskRoutes.js");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

app.listen(process.env.PORT, () => console.log(`Server running on ${process.env.PORT}`));
