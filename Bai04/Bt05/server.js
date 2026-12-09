
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Middleware đọc dữ liệu form
app.use(express.urlencoded({
    extended: false,
    limit: "20kb"
}));

// Middleware ghi nhật ký
app.use((req, res, next) => {
    const time = new Date().toLocaleString("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh"
    });

    console.log(
        `[${time}] ${req.method} ${req.originalUrl}`
    );

    next();
});

// Middleware phục vụ CSS
app.use(express.static(path.join(__dirname, "public")));

// Routes
const bookRoutes = require("./routes/bookRoutes");
app.use("/", bookRoutes);

// Xử lý 404
app.use((req, res, next) => {
    const error = new Error("Không tìm thấy trang yêu cầu.");
    error.status = 404;
    next(error);
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
    console.error("ERROR:", err.message);

    const status = err.status || 500;

    res.status(status).render("error", {
        title: "Thông báo lỗi",
        status,
        message: status === 500
            ? "Máy chủ gặp sự cố. Vui lòng thử lại."
            : err.message
    });
});

// Khởi động server
app.listen(PORT, "0.0.0.0", () => {
    console.log("================================");
    console.log("BOOK MANAGEMENT SYSTEM");
    console.log(`Server: http://localhost:${PORT}`);
    console.log("================================");
});
