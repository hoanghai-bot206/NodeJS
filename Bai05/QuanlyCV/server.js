const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

// Middleware doc JSON
app.use(express.json());

// Ket noi MongoDB
connectDB();

// Import routes
const taskRoutes = require('./routes/taskRoutes');

// Su dung routes
app.use('/api/tasks', taskRoutes);

// Trang chu
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Task Management API is running!'
    });
});

// Xu ly loi JSON khong hop le
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            message: 'JSON khong hop le'
        });
    }

    res.status(500).json({
        message: 'Loi server',
        error: err.message
    });
});

// Khoi dong server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});