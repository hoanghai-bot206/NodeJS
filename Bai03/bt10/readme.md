BÀI TẬP 10 - Liên kết hai Collection trong MongoDB

1. Giới thiệu

Bài tập thực hành kết hợp dữ liệu giữa hai collection trong MongoDB bằng aggregate() và $lookup.

Database: qlsinhvien

Collection 1: departments

Collection 2: students_join

2. Nội dung thực hiện

Tạo collection departments gồm 2 khoa:

CNTT - Công nghệ thông tin

QTKD - Quản trị kinh doanh

Tạo collection students_join gồm 4 sinh viên.

Sử dụng aggregate() để truy vấn dữ liệu.

Sử dụng $lookup liên kết hai collection thông qua trường makhoa.

Hiển thị danh sách sinh viên kèm tên khoa tương ứng.

3. Các lệnh cài đặt và thực hiện

Cài đặt thư viện MongoDB

bash

npm init -y

npm install mongodb

Chạy chương trình

bash

node bai10.js

4. Các câu lệnh MongoDB sử dụng

Lệnh Chức năng

insertMany() Thêm nhiều dữ liệu

aggregate()	Truy vấn tổng hợp

$lookup	Liên kết hai collection

$unwind	Tách mảng thành đối tượng

$project Chọn trường cần hiển thị

5. Hình ảnh minh chứng

Ảnh 1: Kết quả chạy chương trình

![alt text](image/ketqua.png)

Ảnh 2: Dữ liệu trong MongoDB Compass

![!MongoDB Compass](image/MongoDB1.png)

![alt text](image/MongoDB2.png)