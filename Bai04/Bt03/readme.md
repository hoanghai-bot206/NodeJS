BÀI THỰC HÀNH 03 - NODEJS
Chủ đề: Middleware trong Express.js

Môn học: Lập trình ứng dụng Web

Bài thực hành: Bai04 - Bt03

Công nghệ sử dụng: Node.js, Express.js, HTML, CSS

PHẦN 1. THỰC HIỆN TRÊN MÁY CÁ NHÂN (LOCALHOST)
1. Giới thiệu bài tập

Xây dựng ứng dụng Web sử dụng Node.js và Express.js, thực hành Middleware với các chức năng:

-Xây dựng trang chủ /.
-Xây dựng trang tin tức /news.
-Xây dựng trang quản trị /admin.
-Xây dựng trang thống kê /stats.
-Middleware ghi nhật ký truy cập gồm thời gian, phương thức HTTP và đường dẫn.
-Middleware đếm tổng số request gửi đến máy chủ.
-Kiểm soát truy cập trang quản trị bằng mã truy cập giả lập.
-Xử lý các mã trạng thái HTTP 200, 403 và 404.
-Quan sát Server Logs khi người dùng truy cập ứng dụng.
2. Các bước thực hiện
Bước 1: Khởi tạo dự án

Mở Terminal và thực hiện:

bash
mkdir Bt03
cd Bt03
npm init -y

Bước 2: Cài đặt Express.js
bash
npm install express

Bước 3: Tạo cấu trúc thư mục
text
Bt03/
├── public/
│   └── style.css
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md

Bước 4: Viết chương trình JavaScript

Tạo file server.js, xây dựng các route và Middleware theo yêu cầu.

Bước 5: Thiết kế giao diện

Tạo file public/style.css để thiết kế giao diện cho các trang.

Bước 6: Khởi chạy ứng dụng
bash
npm start


Truy cập ứng dụng tại:

http://localhost:3000

3. Kết quả thực hiện trên localhost
Hình 1: Giao diện trang chủ

![!Trang chủ](image/TrangChu.png)

Hình 2: Giao diện trang tin tức

![!Trang tin tức](image/TinTuc.png)

Hình 3: Giao diện đăng nhập quản trị

![!Trang quản trị](image/QuanTri.png)

Mã truy cập giả lập: 123456

Hình 4: Kết quả truy cập bị từ chối - HTTP 403

![!Lỗi 403](image/403.png)

Hình 5: Giao diện thống kê request

![!Thống kê](image/ThongKe.png)

Hình 7: Kết quả đường dẫn không tồn tại - HTTP 404

![!Lỗi 404](image/404.png)

Hình 8: Kết quả Server Logs

![!Server Logs](image/ServerLogs.png)

PHẦN 2. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOSTING

Website: https://nodejs-3-oeoj.onrender.com/
