
// routes/bookRoutes.js

const express = require("express");
const router = express.Router();

const bookController = require("../controllers/bookController");

// Danh sách và tìm kiếm
router.get("/", bookController.index);

// Form thêm sách
router.get("/add", bookController.addForm);

// Xử lý thêm sách
router.post("/add", bookController.create);

// Xem chi tiết
router.get("/:id", bookController.detail);

// Form sửa
router.get("/:id/edit", bookController.editForm);

// Cập nhật sách
router.post("/:id/update", bookController.update);

// Xóa sách
router.post("/:id/delete", bookController.delete);

module.exports = router;
