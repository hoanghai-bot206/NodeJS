const express = require('express');
const router = express.Router();

const {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} = require('../controllers/taskController');

// Lay danh sach cong viec
router.get('/', getTasks);

// Xem chi tiet cong viec
router.get('/:id', getTaskById);

// Them cong viec
router.post('/', createTask);

// Cap nhat cong viec
router.put('/:id', updateTask);

// Xoa cong viec
router.delete('/:id', deleteTask);

module.exports = router;