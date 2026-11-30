
const { MongoClient } = require('mongodb');

// Thông tin kết nối MongoDB
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try {
        // 1. Kết nối MongoDB
        await client.connect();
        console.log('Kết nối MongoDB thành công!');

        // 2. Chọn database
        const db = client.db('qlsinhvien');

        // 3. Chọn collection
        const departments = db.collection('departments');
        const students = db.collection('students_join');

        // 4. Xóa dữ liệu cũ để tránh trùng lặp
        await departments.deleteMany({});
        await students.deleteMany({});

        // 5. Thêm 2 khoa
        const departmentData = [
            {
                makhoa: 'CNTT',
                tenkhoa: 'Công nghệ thông tin'
            },
            {
                makhoa: 'QTKD',
                tenkhoa: 'Quản trị kinh doanh'
            }
        ];

        await departments.insertMany(departmentData);
        console.log('Thêm 2 khoa thành công!');

        // 6. Thêm 4 sinh viên
        const studentData = [
            {
                masv: 'SV001',
                hoten: 'Nguyễn Hoàng Hải',
                makhoa: 'CNTT'
            },
            {
                masv: 'SV002',
                hoten: 'Tran Quốc Huy',
                makhoa: 'QTKD'
            },
            {
                masv: 'SV003',
                hoten: 'Phạm Hoàng Hải',
                makhoa: 'CNTT'
            },
            {
                masv: 'SV004',
                hoten: 'Lê Hoàng Anh Tiên',
                makhoa: 'QTKD'
            }
        ];

        await students.insertMany(studentData);
        console.log('Thêm 4 sinh viên thành công!');

        // 7. Sử dụng aggregate() và $lookup
        const result = await students.aggregate([
            {
                $lookup: {
                    from: 'departments',
                    localField: 'makhoa',
                    foreignField: 'makhoa',
                    as: 'thongTinKhoa'
                }
            },
            {
                $unwind: '$thongTinKhoa'
            },
            {
                $project: {
                    _id: 0,
                    masv: 1,
                    hoten: 1,
                    makhoa: 1,
                    tenkhoa: '$thongTinKhoa.tenkhoa'
                }
            }
        ]).toArray();

        // 8. Hiển thị danh sách sinh viên kèm tên khoa
        console.log('\n===== DANH SÁCH SINH VIÊN KÈM TÊN KHOA =====');

        result.forEach((sv, index) => {
            console.log(`\nSinh viên ${index + 1}:`);
            console.log('Mã sinh viên:', sv.masv);
            console.log('Họ tên:', sv.hoten);
            console.log('Mã khoa:', sv.makhoa);
            console.log('Tên khoa:', sv.tenkhoa);
        });

        console.log('\nTổng số sinh viên:', result.length);
        console.log('Tổng số khoa:', departmentData.length);

        console.log('\nHoàn thành bài tập 10!');

    } catch (error) {
        console.error('Có lỗi xảy ra:', error);
    } finally {
        await client.close();
        console.log('Đã đóng kết nối MongoDB.');
    }
}

main();
