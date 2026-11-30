
const { MongoClient } = require('mongodb');

// Thông tin kết nối MongoDB
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try {
        // 1. Kết nối database
        await client.connect();
        console.log('Kết nối MongoDB thành công!');

        const db = client.db('qlsinhvien');
        const collection = db.collection('students_test');

        console.log('Đã chọn database qlsinhvien');
        console.log('Đã chọn collection students_test');

        // 2. Xóa dữ liệu cũ để tránh trùng lặp khi chạy lại
        await collection.deleteMany({});

        // 3. Thêm ít nhất 5 sinh viên mẫu
        const students = [
            { masv: 'SV001', hoten: 'Trần Quốc Huy', tuoi: 20, diem: 8.5 },
            { masv: 'SV002', hoten: 'Nguyễn Hoàng Hải', tuoi: 21, diem: 4.5 },
            { masv: 'SV003', hoten: 'Phạm Hoàng Hải', tuoi: 19, diem: 7.0 },
            { masv: 'SV004', hoten: 'Lê Hoàng Anh Tiên', tuoi: 20, diem: 3.5 },
            { masv: 'SV005', hoten: 'Đỗ Chí Đức', tuoi: 22, diem: 9.0 },
            { masv: 'SV006', hoten: 'Nguyễn Quốc Huy', tuoi: 21, diem: 5.5 }
        ];

        const insertResult = await collection.insertMany(students);
        console.log('\nThêm sinh viên thành công:', insertResult.insertedCount);

        // 4. Dùng deleteOne() xóa sinh viên theo mã SV
        const deleteOneResult = await collection.deleteOne({
            masv: 'SV001'
        });

        console.log('\n--- XÓA MỘT SINH VIÊN ---');
        console.log('Mã sinh viên cần xóa: SV001');
        console.log('Số bản ghi đã xóa:', deleteOneResult.deletedCount);

        // 5. Dùng deleteMany() xóa sinh viên có điểm dưới 5
        const deleteManyResult = await collection.deleteMany({
            diem: { $lt: 5 }
        });

        console.log('\n--- XÓA NHIỀU SINH VIÊN ---');
        console.log('Điều kiện: Điểm dưới 5');
        console.log('Số bản ghi đã xóa:', deleteManyResult.deletedCount);

        // 6. Hiển thị danh sách sinh viên còn lại bằng find()
        console.log('\n--- DANH SÁCH SINH VIÊN CÒN LẠI ---');

        const remainingStudents = await collection.find({}).toArray();

        console.log('Tổng số sinh viên còn lại:', remainingStudents.length);

        remainingStudents.forEach((sv, index) => {
            console.log(`\nSinh viên ${index + 1}:`);
            console.log('Mã SV:', sv.masv);
            console.log('Họ tên:', sv.hoten);
            console.log('Tuổi:', sv.tuoi);
            console.log('Điểm:', sv.diem);
        });

        console.log('\nHoàn thành bài tập 09!');

    } catch (error) {
        console.error('Có lỗi xảy ra:', error);
    } finally {
        await client.close();
        console.log('\nĐã đóng kết nối MongoDB.');
    }
}

main();
