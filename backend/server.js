const express = require("express");
const cors = require("cors");
const progressRoutes = require("./routes/progress");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/progress", progressRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));