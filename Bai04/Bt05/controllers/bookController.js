
// controllers/bookController.js

const Book = require("../models/bookModel");

// Kiểm tra dữ liệu sách
function validateBook(data, id = null) {
    const { code, name, author, category, year, quantity } = data;

    if (
        !code?.trim() ||
        !name?.trim() ||
        !author?.trim() ||
        !category?.trim()
    ) {
        return "Vui lòng nhập đầy đủ thông tin sách.";
    }

    if (
        code.length > 20 ||
        name.length > 150 ||
        author.length > 100 ||
        category.length > 50
    ) {
        return "Một số trường dữ liệu vượt quá độ dài cho phép.";
    }

    const currentYear = new Date().getFullYear();

    if (
        !/^\d+$/.test(String(year)) ||
        Number(year) < 1000 ||
        Number(year) > currentYear
    ) {
        return "Năm xuất bản không hợp lệ.";
    }

    if (
        !/^\d+$/.test(String(quantity)) ||
        Number(quantity) < 0 ||
        Number(quantity) > 100000
    ) {
        return "Số lượng phải là số nguyên không âm.";
    }

    const duplicate = Book.getAll().find(book =>
        book.code.toLowerCase() === code.trim().toLowerCase() &&
        book.id !== Number(id)
    );

    if (duplicate) {
        return "Mã sách đã tồn tại.";
    }

    return null;
}

// Chuẩn hóa dữ liệu
function normalizeBook(data) {
    return {
        code: data.code.trim(),
        name: data.name.trim(),
        author: data.author.trim(),
        category: data.category.trim(),
        year: Number(data.year),
        quantity: Number(data.quantity)
    };
}

// Hiển thị danh sách và tìm kiếm
exports.index = (req, res) => {
    const keyword = req.query.keyword || "";

    const books = Book.search(keyword);

    res.render("index", {
        title: "Quản lý thư viện",
        books,
        keyword
    });
};

// Xem chi tiết
exports.detail = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error("Không tìm thấy sách.");
        error.status = 404;
        return next(error);
    }

    res.render("detail", {
        title: "Chi tiết sách",
        book
    });
};

// Hiển thị form thêm
exports.addForm = (req, res) => {
    res.render("add", {
        title: "Thêm sách",
        error: null,
        book: {}
    });
};

// Xử lý thêm sách
exports.create = (req, res, next) => {
    const errorMessage = validateBook(req.body);

    if (errorMessage) {
        return res.status(400).render("add", {
            title: "Thêm sách",
            error: errorMessage,
            book: req.body
        });
    }

    Book.create(normalizeBook(req.body));

    res.redirect("/");
};

// Hiển thị form sửa
exports.editForm = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error("Không tìm thấy sách.");
        error.status = 404;
        return next(error);
    }

    res.render("edit", {
        title: "Sửa thông tin sách",
        error: null,
        book
    });
};

// Xử lý cập nhật
exports.update = (req, res, next) => {
    const book = Book.getById(req.params.id);

    if (!book) {
        const error = new Error("Không tìm thấy sách.");
        error.status = 404;
        return next(error);
    }

    const errorMessage = validateBook(req.body, req.params.id);

    if (errorMessage) {
        return res.status(400).render("edit", {
            title: "Sửa thông tin sách",
            error: errorMessage,
            book: {
                ...req.body,
                id: book.id
            }
        });
    }

    Book.update(
        req.params.id,
        normalizeBook(req.body)
    );

    res.redirect("/");
};

// Xóa sách
exports.delete = (req, res, next) => {
    const success = Book.remove(req.params.id);

    if (!success) {
        const error = new Error("Không tìm thấy sách để xóa.");
        error.status = 404;
        return next(error);
    }

    res.redirect("/");
};
