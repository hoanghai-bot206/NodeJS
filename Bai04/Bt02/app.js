
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

const products = require('./data/products');

// Sử dụng CSS
app.use(express.static(path.join(__dirname, 'views')));

// Hàm tạo giao diện HTML
function renderProducts(list, title) {
    let html = `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} - GREEN GARDEN</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>

        <header>
            <h1>🥬 Tiệm rau nhà Hải</h1>
            <p>Rau sạch mỗi ngày - Sống xanh mỗi ngày</p>
        </header>

        <nav>
            <a href="/">Trang chủ</a>
            <a href="/products">Sản phẩm</a>
        </nav>

        <div class="container">
            <h2>🌱 ${title}</h2>

            <div class="search-box">
                <form action="/search" method="GET">
                    <input
                        type="text"
                        name="name"
                        placeholder="Nhập tên rau củ quả..."
                    >
                    <button type="submit" class="btn">Tìm kiếm</button>
                </form>

                <form action="/filter" method="GET">
                    <input
                        type="number"
                        name="maxPrice"
                        placeholder="Nhập giá tối đa..."
                        min="0"
                    >
                    <button type="submit" class="btn">Lọc giá</button>
                </form>
            </div>

            <div class="product-list">
    `;

    if (list.length === 0) {
        html += `
            <p>Không tìm thấy sản phẩm phù hợp!</p>
        `;
    }

    list.forEach(product => {
        html += `
            <div class="product-card">
                <h3>🥗 ${product.name}</h3>

                <p class="price">
                    ${product.price.toLocaleString('vi-VN')} VNĐ/kg
                </p>

                <p class="category">
                    Danh mục: ${product.category}
                </p>

                <a class="btn" href="/products/${product.id}">
                    Xem chi tiết
                </a>
            </div>
        `;
    });

    html += `
            </div>
        </div>

        <footer>
            <p>© 2026 Tiệm rau nhà Hải</p>
            <p>Thực phẩm sạch - Cuộc sống xanh</p>
        </footer>

    </body>
    </html>
    `;

    return html;
}

// Trang chủ
app.get('/', (req, res) => {
    res.redirect('/products');
});

// Danh sách sản phẩm
app.get('/products', (req, res) => {
    res.send(renderProducts(products, 'DANH SÁCH RAU CỦ QUẢ'));
});

// Tìm kiếm sản phẩm theo tên
app.get('/search', (req, res) => {
    const name = (req.query.name || '').trim().toLowerCase();

    const result = products.filter(product =>
        product.name.toLowerCase().includes(name)
    );

    res.send(
        renderProducts(result, `KẾT QUẢ TÌM KIẾM: ${name || 'TẤT CẢ'}`)
    );
});

// Lọc sản phẩm theo giá tối đa
app.get('/filter', (req, res) => {
    const maxPrice = req.query.maxPrice;

    if (
        maxPrice === undefined ||
        maxPrice.trim() === '' ||
        !Number.isFinite(Number(maxPrice)) ||
        Number(maxPrice) < 0
    ) {
        return res.status(400).send(
            'Vui lòng nhập giá tối đa hợp lệ!'
        );
    }

    const result = products.filter(product =>
        product.price <= Number(maxPrice)
    );

    res.send(
        renderProducts(result, `SẢN PHẨM DƯỚI ${Number(maxPrice).toLocaleString('vi-VN')} VNĐ`)
    );
});

// Chi tiết sản phẩm
app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).sendFile(
            path.join(__dirname, 'views', 'notfound.html')
        );
    }

    const html = `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Chi tiết sản phẩm - GREEN GARDEN</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>

        <header>
            <h1>🥬 Tiệm rau nhà Hải</h1>
            <p>Rau sạch mỗi ngày - Sống xanh mỗi ngày</p>
        </header>

        <nav>
            <a href="/">Trang chủ</a>
            <a href="/products">Sản phẩm</a>
        </nav>

        <div class="container">
            <div class="detail-card">
                <h2>🌱 CHI TIẾT SẢN PHẨM</h2>

                <h3>${product.name}</h3>

                <p><strong>Mã sản phẩm:</strong> ${product.id}</p>

                <p><strong>Giá bán:</strong>
                    <span class="price">
                        ${product.price.toLocaleString('vi-VN')} VNĐ/kg
                    </span>
                </p>

                <p><strong>Danh mục:</strong> ${product.category}</p>

                <a href="/products" class="btn">Quay lại danh sách</a>
            </div>
        </div>

        <footer>
            <p>© 2026 Tiệm rau nhà Hải</p>
            <p>Thực phẩm sạch - Cuộc sống xanh</p>
        </footer>

    </body>
    </html>
    `;

    res.send(html);
});

// Trang không tìm thấy
app.use((req, res) => {
    res.status(404).sendFile(
        path.join(__dirname, 'views', 'notfound.html')
    );
});

// Khởi động server
app.listen(PORT, () => {
    console.log('================================');
    console.log(' GREEN GARDEN SERVER');
    console.log(` http://localhost:${PORT}`);
    console.log('================================');
});
