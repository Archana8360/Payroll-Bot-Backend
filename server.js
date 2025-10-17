const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); 
require('dotenv').config();

const whatsappRoutes = require('./routes/whatsapp');
const broadcastRoutes = require('./routes/broadcast');
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const questionRoutes = require("./routes/questions");

const connectDB = require("./config/db");
connectDB();

const app = express();

// ✅ Enable CORS
app.use(cors());

// Body parsers
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Routes
app.use('/whatsapp', whatsappRoutes);
app.use('/broadcast', broadcastRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/broadcast", broadcastRoutes);
app.use("/api/whatsapp", whatsappRoutes);


// Health check
app.get('/', (req, res) => res.send('Server is running 🚀'));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



