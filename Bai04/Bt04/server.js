
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Cấu hình Pug
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Middleware đọc dữ liệu POST
app.use(express.urlencoded({
    extended: false,
    limit: "10kb"
}));

// Middleware sử dụng CSS
app.use(express.static(path.join(__dirname, "public")));

// Middleware ghi nhật ký
app.use((req, res, next) => {
    console.log(
        `[${new Date().toLocaleString("vi-VN")}] ${req.method} ${req.originalUrl}`
    );
    next();
});

// Trang chủ
app.get("/", (req, res) => {
    res.status(200).render("index", {
        title: "Tính điểm học tập",
        error: null
    });
});

// Xử lý dữ liệu POST
app.post("/calculate", (req, res, next) => {
    try {
        const { fullname, regular, midterm, final } = req.body;

        // Kiểm tra họ tên
        if (
            typeof fullname !== "string" ||
            fullname.trim().length < 2 ||
            fullname.trim().length > 100
        ) {
            return res.status(400).render("index", {
                title: "Tính điểm học tập",
                error: "Họ tên phải có từ 2 đến 100 ký tự."
            });
        }

        // Hàm kiểm tra điểm
        function validateScore(value) {
            if (typeof value !== "string" || value.trim() === "") {
                return false;
            }

            const score = Number(value);

            return Number.isFinite(score) &&
                   score >= 0 &&
                   score <= 10;
        }

        if (
            !validateScore(regular) ||
            !validateScore(midterm) ||
            !validateScore(final)
        ) {
            return res.status(400).render("index", {
                title: "Tính điểm học tập",
                error: "Điểm phải là số từ 0 đến 10. Vui lòng kiểm tra lại."
            });
        }

        // Chuyển dữ liệu sang kiểu số
        const regularScore = Number(regular);
        const midtermScore = Number(midterm);
        const finalScore = Number(final);

        // Tính điểm trung bình theo trọng số
        const average =
            regularScore * 0.2 +
            midtermScore * 0.3 +
            finalScore * 0.5;

        const roundedAverage = Number(average.toFixed(2));

        // Xếp loại học tập
        let classification;

        if (roundedAverage >= 8) {
            classification = "Giỏi";
        } else if (roundedAverage >= 6.5) {
            classification = "Khá";
        } else if (roundedAverage >= 5) {
            classification = "Trung bình";
        } else if (roundedAverage >= 3.5) {
            classification = "Yếu";
        } else {
            classification = "Kém";
        }

        // Hiển thị kết quả
        res.status(200).render("result", {
            title: "Kết quả học tập",
            fullname: fullname.trim(),
            regular: regularScore,
            midterm: midtermScore,
            final: finalScore,
            average: roundedAverage,
            classification
        });

    } catch (error) {
        next(error);
    }
});

// Xử lý đường dẫn không tồn tại
app.use((req, res, next) => {
    const error = new Error("Không tìm thấy trang bạn yêu cầu.");
    error.status = 404;
    next(error);
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
    console.error("Server Error:", err.message);

    const status = err.status || 500;

    res.status(status).render("error", {
        title: "Có lỗi xảy ra",
        status,
        message: status === 500
            ? "Máy chủ gặp lỗi. Vui lòng thử lại sau."
            : err.message
    });
});

// Khởi động máy chủ
app.listen(PORT, "0.0.0.0", () => {
    console.log("--------------------------------");
    console.log("ỨNG DỤNG TÍNH ĐIỂM ĐANG CHẠY");
    console.log(`http://localhost:${PORT}`);
    console.log("--------------------------------");
});
