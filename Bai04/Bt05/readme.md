BÀI TẬP BT05 – QUẢN LÝ THƯ VIỆN SÁCH

Môn học: Lập trình Web với Node.js
Đề tài: Xây dựng ứng dụng quản lý thư viện sách theo mô hình MVC
Công nghệ: Node.js, Express.js, Pug, HTML, CSS
Repository: NodeJS/Bai04/Bt05

PHẦN 1. XÂY DỰNG VÀ CHẠY ỨNG DỤNG TRÊN LOCALHOST
1. Giới thiệu ứng dụng

Xây dựng ứng dụng quản lý thư viện sách sử dụng Node.js và Express.js theo mô hình MVC (Models, Views, Controllers, Routes).

Các chức năng chính:

Hiển thị danh sách sách.
Xem chi tiết sách.
Thêm sách mới.
Sửa thông tin sách.
Xóa sách.
Tìm kiếm sách theo mã, tên, tác giả và thể loại.
Kiểm tra tính hợp lệ của dữ liệu.
Sử dụng Middleware ghi nhật ký truy cập.
Sử dụng Middleware xử lý lỗi.

Dữ liệu ban đầu gồm ít nhất 10 quyển sách, mỗi quyển có mã sách, tên sách, tác giả, thể loại, năm xuất bản và số lượng.

2. Cấu trúc thư mục
text
Bt05/
├── models/
│   └── bookModel.js
├── views/
│   ├── layout.pug
│   ├── index.pug
│   ├── detail.pug
│   ├── add.pug
│   ├── edit.pug
│   └── error.pug
├── controllers/
│   └── bookController.js
├── routes/
│   └── bookRoutes.js
├── public/
│   └── style.css
├── images/
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md

3. Các lệnh thực hiện
Bước 1: Khởi tạo dự án
bash
npm init -y

Bước 2: Cài đặt thư viện
bash
npm install express pug

Bước 3: Cấu hình package.json

Thêm lệnh chạy ứng dụng:

json
"scripts": {
  "start": "node server.js"
}

Bước 4: Viết mã nguồn
models/bookModel.js: Quản lý dữ liệu sách.
controllers/bookController.js: Xử lý nghiệp vụ.
routes/bookRoutes.js: Khai báo các đường dẫn.
views/: Xây dựng giao diện bằng Pug.
public/style.css: Thiết kế giao diện.
server.js: Khởi chạy ứng dụng và cấu hình Middleware.
Bước 5: Khởi chạy ứng dụng
bash
npm start


Truy cập địa chỉ:

http://localhost:3000

4. Kết quả thực hiện trên máy cá nhân
Hình 1: Giao diện danh sách sách

![!Danh sách sách](image/TrangChu.png)

Hình 2: Giao diện thêm sách

![!Thêm sách](image/Them.png)

Hình 3: Giao diện chi tiết sách

![!Chi tiết sách](image/ChiTiet.png)

Hình 4: Giao diện sửa thông tin sách

![!Sửa sách](image/Sua.png)

Hình 5: Kết quả tìm kiếm sách

![!Tìm kiếm sách](image/Tim.png)

Hình 6: Kiểm tra dữ liệu không hợp lệ

![!Kiểm tra dữ liệu](image/404.png)

Hình 7: Middleware ghi nhật ký

![!Server Logs](image/ServerLogs.png)

PHẦN 2. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOSTING
1. Nền tảng triển khai

Website: https://nodejs-2-e8r6.onrender.com/

