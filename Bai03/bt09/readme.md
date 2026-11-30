BÀI TẬP 09 - NODEJS VÀ MONGODB

1. Giới thiệu

Bài tập thực hành kết nối MongoDB bằng Node.js và thực hiện thao tác xóa dữ liệu trong collection.

Database: qlsinhvien

Collection: students_test

2. Nội dung thực hiện

Kết nối database qlsinhvien.

Sử dụng collection students_test.

Thêm ít nhất 5 sinh viên mẫu gồm:

masv

hoten

tuoi

diem

Sử dụng deleteOne() để xóa một sinh viên theo mã sinh viên.

Sử dụng deleteMany() để xóa các sinh viên có điểm dưới 5.

Hiển thị số bản ghi đã xóa.

Sử dụng find() hiển thị danh sách sinh viên còn lại.

3. Các lệnh cài đặt và chạy

Cài đặt Node.js package

bash

npm init -y

npm install mongodb

Khởi động chương trình

Đảm bảo MongoDB Server đang chạy, sau đó thực hiện:

bash

node bai09.js

4. Các hàm MongoDB sử dụng

Hàm	Chức năng

insertMany()	Thêm nhiều sinh viên

deleteOne()	Xóa một sinh viên

deleteMany()	Xóa nhiều sinh viên

find()	Truy vấn danh sách

toArray()	Chuyển kết quả thành mảng

5. Hình ảnh minh chứng


Ảnh 1: Kết quả chạy chương trình

![!Kết quả chạy](image/ketqua.png)

Ảnh 2: Kết quả dữ liệu MongoDB

![bt09/image/MongoDB.png](image/MongoDB.png)
