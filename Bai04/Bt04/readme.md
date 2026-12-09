BÀI THỰC HÀNH BT04
XÂY DỰNG ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP BẰNG NODE.JS VÀ PUG

Môn học: Lập trình Web
Công nghệ: Node.js, Express.js, Pug, HTML, CSS
Repository: NodeJS/Bai04/Bt04

PHẦN 1. THỰC HIỆN TRÊN MÁY CÁ NHÂN (LOCALHOST)
1. Giới thiệu bài tập

Xây dựng ứng dụng Web tính điểm trung bình và xếp loại học tập bằng Node.js, Express.js và Pug.

Các chức năng:

Nhập họ và tên học sinh.
Nhập điểm thường xuyên (20%).
Nhập điểm giữa kỳ (30%).
Nhập điểm cuối kỳ (50%).
Sử dụng phương thức POST để gửi dữ liệu.
Tính điểm trung bình theo trọng số.
Hiển thị kết quả và xếp loại học tập.
Kiểm tra dữ liệu đầu vào.
Xây dựng Middleware xử lý lỗi.
2. Các bước thực hiện
Bước 1: Tạo thư mục dự án
bash
mkdir Bt04
cd Bt04

Bước 2: Khởi tạo dự án Node.js
bash
npm init -y

Bước 3: Cài đặt thư viện
bash
npm install express pug

Bước 4: Tạo cấu trúc thư mục
text
Bt04/
├── views/
│   ├── layout.pug
│   ├── index.pug
│   ├── result.pug
│   └── error.pug
├── public/
│   └── style.css
├── images/
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md

Bước 5: Xây dựng chương trình
Viết chương trình xử lý trong server.js.
Thiết kế giao diện bằng Pug.
Thiết kế CSS trong public/style.css.
Xây dựng Middleware kiểm tra và xử lý lỗi.
Bước 6: Chạy ứng dụng
bash
npm start


Truy cập:

http://localhost:3000

3. Kết quả thực hiện trên localhost
Hình 1: Giao diện trang nhập điểm

![!Giao diện nhập điểm](images/TrangChu.png)

Hình 2: Nhập thông tin học sinh

![!Nhập thông tin](images/Nhap.png)

Hình 3: Kết quả tính điểm trung bình

![!Kết quả tính điểm](images/KetQua.png)

Hình 4: Kiểm tra dữ liệu đầu vào không hợp lệ

![!Kiểm tra dữ liệu](images/404.png)

Hình 5: Kết quả Server Logs

![!Server Logs](images/ServerLogs.png)

4. Công thức tính điểm

Điểm trung bình:

ĐTB = Điểm thường xuyên × 20% + Điểm giữa kỳ × 30% + Điểm cuối kỳ × 50%.

Ví dụ:

Điểm thường xuyên: 8
Điểm giữa kỳ: 7
Điểm cuối kỳ: 9

Kết quả:

ĐTB = 8 × 0,2 + 7 × 0,3 + 9 × 0,5 = 8,2.

Xếp loại: Giỏi.

PHẦN 2. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOSTING

Website: [https://render.com/](https://nodejs-4-i77w.onrender.com/)
