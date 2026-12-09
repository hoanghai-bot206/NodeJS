QUẢN LÝ CÔNG VIỆC – NODEJS (BAI05)
1. Giới thiệu

Dự án xây dựng RESTful API quản lý công việc bằng Node.js, Express.js và MongoDB.

Chức năng
Lấy danh sách công việc.
Xem chi tiết công việc.
Thêm công việc.
Cập nhật công việc.
Xóa công việc.
Lọc công việc theo trạng thái.
Lọc công việc theo mức độ ưu tiên.
2. Công nghệ sử dụng
Node.js
Express.js
MongoDB
Mongoose
Postman
Git và GitHub
3. Cấu trúc thư mục
text
QuanlyCV/
├── config/
│   └── db.js
├── models/
│   └── Task.js
├── controllers/
│   └── taskController.js
├── routes/
│   └── taskRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md

4. Hướng dẫn chạy trên localhost
Bước 1: Cài đặt thư viện
bash
npm install

Bước 2: Cấu hình MongoDB

Tạo file .env:

env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/QuanlyCV

Bước 3: Khởi chạy server
bash
npm run dev


Server chạy tại:

http://localhost:3000

Bước 4: Kiểm thử API bằng Postman
Method	Endpoint	Chức năng
GET	/api/tasks	Lấy danh sách
GET	/api/tasks/:id	Xem chi tiết
POST	/api/tasks	Thêm công việc
PUT	/api/tasks/:id	Cập nhật
DELETE	/api/tasks/:id	Xóa
GET	/api/tasks?status=completed	Lọc trạng thái
GET	/api/tasks?priority=high	Lọc ưu tiên
Ảnh minh chứng chạy localhost

Ảnh 1: API lấy danh sách công việc

![alt text](image/Task.png)

Ảnh 2: Xem chi tiết công việc

![alt text](image/chitiet.png)

Ảnh 3: API thêm công việc

![!POST task](image/them.png)

Ảnh 4: API cập nhật công việc

![!PUT task](image/CapNhat.png)

Ảnh 5: API xóa công việc

![!DELETE task](image/Xoa.png)

Ảnh 6: API lọc công việc

![!Filter tasks](image/Loc.png)

Ảnh 7: Dữ liệu trong MongoDB Compass

![alt text](image/MG.png)


Ảnh 8: Lọc công việc ưu tiên cao

![alt text](image/High.png)

Ảnh 9: 404

![alt text](image/titlerong.png)

![alt text](image/404.png)

5. Triển khai ứng dụng trên Free Host
Nền tảng triển khai
Hosting: Render.
Database: MongoDB Atlas.
Source code: GitHub.
Các bước triển khai
Tạo tài khoản MongoDB Atlas.
Tạo database và lấy MongoDB connection string.
Đẩy source code lên GitHub.
Đăng nhập Render.
Tạo Web Service và kết nối repository GitHub.
Chọn thư mục gốc của dự án là Bai05/QuanlyCV nếu triển khai từ repository NodeJS.
Cấu hình Build Command: npm install.
Cấu hình Start Command: npm start.
Thêm biến môi trường MONGO_URI và NODE_ENV=production.
Nhấn Deploy và chờ ứng dụng khởi chạy thành công.
Link ứng dụng đã triển khai
Website/API: [DÁN LINK RENDER CỦA BẠN VÀO ĐÂY]
GitHub: [DÁN LINK REPOSITORY CỦA BẠN VÀO ĐÂY]
Ảnh minh chứng triển khai

Ảnh 8: Deploy thành công trên Render

!Render deployment

Ảnh 9: Kiểm tra API online

!Online API

6. Kết luận

Đã xây dựng thành công API quản lý công việc bằng Node.js, Express.js và MongoDB.

Các chức năng CRUD, lọc dữ liệu và kiểm thử API bằng Postman đã được thực hiện. Dự án được lưu trữ trên GitHub và triển khai trên nền tảng hosting miễn phí.