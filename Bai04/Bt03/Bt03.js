
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// Mã truy cập quản trị giả lập
const ADMIN_CODE = "123456";

// Biến đếm số lượng request
let requestCount = 0;

// Đọc dữ liệu từ form
app.use(express.urlencoded({ extended: true }));

// Sử dụng thư mục CSS
app.use(express.static("public"));

// =====================================
// MIDDLEWARE 1: GHI NHẬT KÝ TRUY CẬP
// =====================================
app.use((req, res, next) => {
    const time = new Date().toLocaleString("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh"
    });

    console.log(
        `[${time}] ${req.method} ${req.originalUrl}`
    );

    next();
});

// =====================================
// MIDDLEWARE 2: ĐẾM SỐ LƯỢNG REQUEST
// =====================================
app.use((req, res, next) => {
    requestCount++;
    next();
});

// =====================================
// HÀM TẠO GIAO DIỆN CHUNG
// =====================================
function layout(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">
        <title>${title}</title>
        <link rel="stylesheet" href="/style.css">
    </head>

    <body>
        <header>
            <h1>Middleware</h1>
            <p>Ứng dụng quản lý và giám sát máy chủ Node.js</p>

            <nav>
                <a href="/">Trang chủ</a>
                <a href="/news">Tin tức</a>
                <a href="/admin">Quản trị</a>
                <a href="/stats">Thống kê</a>
            </nav>
        </header>

        <main>
            ${content}
        </main>

        <footer>
            © 2026 Middleware- Node.js & Express
        </footer>
    </body>
    </html>
    `;
}

// =====================================
// TRANG CHỦ /
// =====================================
app.get("/", (req, res) => {

    res.status(200).send(layout("Trang chủ", `
        <div class="container">
            <h1>Chào mừng bạn!</h1>

            <p>
                Đây là ứng dụng thực hành Middleware
                trong Express.js.
            </p>

            <p>
                Hệ thống hỗ trợ ghi nhật ký,
                đếm request và kiểm soát truy cập.
            </p>

            <a href="/news" class="btn">
                Khám phá tin tức
            </a>
        </div>
    `));

});

// =====================================
// TRANG TIN TỨC /news
// =====================================
app.get("/news", (req, res) => {

    res.status(200).send(layout("Tin tức", `
        <div class="container">
            <h1>Trang tin tức</h1>

            <p>
                Chào mừng đến với chuyên mục tin tức.
            </p>

            <div class="stat-card">
                <h2>News</h2>
                <p>Thông tin và bài viết mới nhất.</p>
            </div>

            <a href="/" class="btn">
                Quay lại trang chủ
            </a>
        </div>
    `));

});

// =====================================
// MIDDLEWARE 3: KIỂM TRA ADMIN
// =====================================
function checkAdmin(req, res, next) {

    const code = req.body.code;

    if (code !== ADMIN_CODE) {

        return res.status(403).send(layout(
            "403 - Forbidden",
            `
            <div class="container">
                <h1 class="status-error">
                    403 - Forbidden
                </h1>

                <p>
                    Bạn không có quyền truy cập
                    trang quản trị!
                </p>

                <a href="/admin" class="btn">
                    Thử lại
                </a>
            </div>
            `
        ));
    }

    next();
}

// =====================================
// TRANG ĐĂNG NHẬP ADMIN
// =====================================
app.get("/admin", (req, res) => {

    res.status(200).send(layout("Quản trị", `
        <div class="container">
            <h1>Đăng nhập quản trị</h1>

            <p>Vui lòng nhập mã truy cập.</p>

            <form action="/admin" method="POST">

                <input
                    type="password"
                    name="code"
                    placeholder="Nhập mã truy cập"
                    required
                >

                <button type="submit">
                    Đăng nhập
                </button>

            </form>
        </div>
    `));

});

// =====================================
// XỬ LÝ ĐĂNG NHẬP ADMIN
// =====================================
app.post("/admin", checkAdmin, (req, res) => {

    res.status(200).send(layout("Quản trị thành công", `
        <div class="container">
            <h1 class="status-success">
                200 - Đăng nhập thành công!
            </h1>

            <p>
                Chào mừng quản trị viên đến
                với hệ thống.
            </p>

            <a href="/stats" class="btn">
                Xem thống kê
            </a>
        </div>
    `));

});

// =====================================
// TRANG THỐNG KÊ /stats
// =====================================
app.get("/stats", (req, res) => {

    res.status(200).send(layout("Thống kê", `
        <div class="container">
            <h1>Thống kê hệ thống</h1>

            <div class="stat-card">
                <p>Tổng số request đến máy chủ</p>

                <h2>${requestCount}</h2>
            </div>

            <p>
                Số lượng request được cập nhật
                mỗi khi có yêu cầu mới.
            </p>

            <a href="/" class="btn">
                Quay lại trang chủ
            </a>
        </div>
    `));

});

// =====================================
// XỬ LÝ LỖI 404
// =====================================
app.use((req, res) => {

    res.status(404).send(layout("404 - Not Found", `
        <div class="container">
            <h1 class="status-error">
                404 - Not Found
            </h1>

            <p>
                Đường dẫn bạn truy cập
                không tồn tại!
            </p>

            <a href="/" class="btn">
                Quay lại trang chủ
            </a>
        </div>
    `));

});

// =====================================
// KHỞI ĐỘNG SERVER
// =====================================
app.listen(PORT, "0.0.0.0", () => {

    console.log("--------------------------------");
    console.log("SERVER ĐANG HOẠT ĐỘNG");
    console.log(`URL: http://localhost:${PORT}`);
    console.log("--------------------------------");

});
