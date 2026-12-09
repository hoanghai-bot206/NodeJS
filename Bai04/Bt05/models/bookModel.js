
// models/bookModel.js

let books = [
    {
        id: 1,
        code: "S001",
        name: "Dế Mèn Phiêu Lưu Ký",
        author: "Tô Hoài",
        category: "Văn học",
        year: 1941,
        quantity: 15
    },
    {
        id: 2,
        code: "S002",
        name: "Nhà Giả Kim",
        author: "Paulo Coelho",
        category: "Tiểu thuyết",
        year: 1988,
        quantity: 20
    },
    {
        id: 3,
        code: "S003",
        name: "Đắc Nhân Tâm",
        author: "Dale Carnegie",
        category: "Kỹ năng sống",
        year: 1936,
        quantity: 12
    },
    {
        id: 4,
        code: "S004",
        name: "Tuổi Trẻ Đáng Giá Bao Nhiêu",
        author: "Rosie Nguyễn",
        category: "Kỹ năng sống",
        year: 2016,
        quantity: 18
    },
    {
        id: 5,
        code: "S005",
        name: "Harry Potter và Hòn Đá Phù Thủy",
        author: "J.K. Rowling",
        category: "Fantasy",
        year: 1997,
        quantity: 10
    },
    {
        id: 6,
        code: "S006",
        name: "Lập Trình JavaScript Cơ Bản",
        author: "Nguyễn Văn Cường",
        category: "Công nghệ",
        year: 2022,
        quantity: 8
    },
    {
        id: 7,
        code: "S007",
        name: "Clean Code",
        author: "Robert C. Martin",
        category: "Công nghệ",
        year: 2008,
        quantity: 7
    },
    {
        id: 8,
        code: "S008",
        name: "Tắt Đèn",
        author: "Ngô Tất Tố",
        category: "Văn học",
        year: 1939,
        quantity: 14
    },
    {
        id: 9,
        code: "S009",
        name: "Cho Tôi Xin Một Vé Đi Tuổi Thơ",
        author: "Nguyễn Nhật Ánh",
        category: "Văn học",
        year: 2008,
        quantity: 16
    },
    {
        id: 10,
        code: "S010",
        name: "Lược Sử Thời Gian",
        author: "Stephen Hawking",
        category: "Khoa học",
        year: 1988,
        quantity: 9
    }
];

// Lấy toàn bộ sách
function getAll() {
    return books;
}

// Tìm sách theo ID
function getById(id) {
    return books.find(book => book.id === Number(id));
}

// Tìm kiếm sách
function search(keyword) {
    const key = keyword.toLowerCase().trim();

    if (!key) return books;

    return books.filter(book =>
        book.code.toLowerCase().includes(key) ||
        book.name.toLowerCase().includes(key) ||
        book.author.toLowerCase().includes(key) ||
        book.category.toLowerCase().includes(key)
    );
}

// Thêm sách
function create(data) {
    const newId = books.length
        ? Math.max(...books.map(book => book.id)) + 1
        : 1;

    const book = {
        id: newId,
        ...data
    };

    books.push(book);
    return book;
}

// Cập nhật sách
function update(id, data) {
    const index = books.findIndex(
        book => book.id === Number(id)
    );

    if (index === -1) return null;

    books[index] = {
        ...books[index],
        ...data
    };

    return books[index];
}

// Xóa sách
function remove(id) {
    const index = books.findIndex(
        book => book.id === Number(id)
    );

    if (index === -1) return false;

    books.splice(index, 1);
    return true;
}

module.exports = {
    getAll,
    getById,
    search,
    create,
    update,
    remove
};
