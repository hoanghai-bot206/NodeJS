const Task = require('../models/Task');

// GET: Lấy danh sách công việc và lọc công việc
exports.getTasks = async (req, res) => {
    try {
        const { status, priority } = req.query;

        const filter = {};

        if (status) {
            const validStatus = [
                'pending',
                'in-progress',
                'completed'
            ];

            if (!validStatus.includes(status)) {
                return res.status(400).json({
                    message: 'Status khong hop le'
                });
            }

            filter.status = status;
        }

        if (priority) {
            const validPriority = [
                'low',
                'medium',
                'high'
            ];

            if (!validPriority.includes(priority)) {
                return res.status(400).json({
                    message: 'Priority khong hop le'
                });
            }

            filter.priority = priority;
        }

        const tasks = await Task.find(filter);

        res.status(200).json({
            message: 'Lay danh sach cong viec thanh cong',
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};


// GET: Xem chi tiet cong viec
exports.getTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                message: 'ID khong hop le'
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            message: 'Lay chi tiet cong viec thanh cong',
            data: task
        });

    } catch (error) {
        res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};


// POST: Them cong viec
exports.createTask = async (req, res) => {
    try {
        const { title, description, status, priority, dueDate } = req.body;

        if (!title || typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'Ten cong viec khong duoc de trong'
            });
        }

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            dueDate
        });

        res.status(201).json({
            message: 'Them cong viec thanh cong',
            data: task
        });

    } catch (error) {
        if (
            error.name === 'ValidationError' ||
            error.name === 'CastError'
        ) {
            return res.status(400).json({
                message: 'Du lieu khong hop le',
                error: error.message
            });
        }

        res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};


// PUT: Cap nhat cong viec
exports.updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                message: 'ID khong hop le'
            });
        }

        const allowedFields = [
            'title',
            'description',
            'status',
            'priority',
            'dueDate'
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'Khong co du lieu hop le de cap nhat'
            });
        }

        if (
            Object.prototype.hasOwnProperty.call(updates, 'title') &&
            (typeof updates.title !== 'string' || !updates.title.trim())
        ) {
            return res.status(400).json({
                message: 'Ten cong viec khong duoc de trong'
            });
        }

        const task = await Task.findByIdAndUpdate(
            id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            message: 'Cap nhat cong viec thanh cong',
            data: task
        });

    } catch (error) {
        if (
            error.name === 'ValidationError' ||
            error.name === 'CastError'
        ) {
            return res.status(400).json({
                message: 'Du lieu khong hop le',
                error: error.message
            });
        }

        res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};


// DELETE: Xoa cong viec
exports.deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
            return res.status(400).json({
                message: 'ID khong hop le'
            });
        }

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            message: 'Xoa cong viec thanh cong',
            data: task
        });

    } catch (error) {
        res.status(500).json({
            message: 'Loi server',
            error: error.message
        });
    }
};