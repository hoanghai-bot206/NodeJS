BÀI 04 – BÀI TẬP 02

XÂY DỰNG ỨNG DỤNG QUẢN LÝ SẢN PHẨM BẰNG NODE.JS

1. Giới thiệu

Tên bài tập: Bt02

Công nghệ: Node.js, Express.js

Ngôn ngữ: JavaScript

Mục tiêu: Xây dựng ứng dụng quản lý và tìm kiếm sản phẩm.

2. Các chức năng

Hiển thị danh sách ít nhất 10 sản phẩm.

Xem chi tiết sản phẩm theo mã ID.

Tìm kiếm sản phẩm theo tên.

Lọc sản phẩm theo giá tối đa.

Xử lý trường hợp không tìm thấy sản phẩm.

Hiển thị thông báo khi đường dẫn không tồn tại.


PHẦN I. CHẠY ỨNG DỤNG TRÊN LOCALHOST

Bước 1. Tạo dự án
bash

npm init -y
npm install express ejs

Bước 3. Khởi chạy chương trình
bash
node app.js


Truy cập:

http://localhost:3000/products

Bước 4. Kiểm tra chức năng

Chức năng	URL

Danh sách sản phẩm/products

Chi tiết sản phẩm/products/1

Tìm kiếm/search?name=

Lọc giá	/filter?maxPrice=

Không tìm thấy	/products/100

Bước 5. Hình ảnh minh chứng

Ảnh 1: Giao diện danh sách sản phẩm

![\[Chèn ảnh chụp màn hình localhost tại đây\]](image/giaodien.png)

Ảnh 2: Giao diện chi tiết sản phẩm

![alt text](image/chitiet.png)

Ảnh 3: Chức năng tìm kiếm sản phẩm

![alt text](image/timkiem.png)

Ảnh 4: Chức năng lọc sản phẩm theo giá

![alt text](image/loc.png)

Ảnh 5: Xử lý trường hợp không tìm thấy sản phẩm

![alt text](image/404.png)

PHẦN II. TRIỂN KHAI ỨNG DỤNG LÊN FREE HOST

1. Đường dẫn nộp bài

GitHub: [Dán đường dẫn repository GitHub tại đây]

Website: [Dán đường dẫn ứng dụng Render tại đây]

