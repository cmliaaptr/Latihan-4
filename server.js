// Sserver.js
const express = require('express');
const app = express();
const port = 8001;

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});


const articles = [
    {
        id: 1,
        title: "Belajar Express.js untuk Pemula",
        urlimage: "https://images.unsplash.com/photo-1592609931095-54a2168ae893",
        description: "Express.js adalah framework web untuk Node.js yang memudahkan pembuatan aplikasi web dan API. Dalam artikel ini, kita akan membahas dasar-dasar Express.js dan bagaimana memulai proyek pertama Anda.",
        author: "Raden Walangsungsang"
    },
    {
        id: 2,
        title: "Membuat API dengan Node.js",
        urlimage: "https://miro.medium.com/v2/1*00n4m1nvItiTF7GsLb40kA.jpeg",
        description: "Untuk membuat API sederhana dengan Node.js dan Express, langkah pertama adalah memastikan Node.js sudah terpasang di Komputer. Setelah itu, kita dapat membuat proyek baru dan menginstal Express.",
        author: "Empu Gandring"
    }
];

// Endpoint GET /api/test/getarticle
app.get('/api/test/getarticle', (req, res) => {
    res.json({
        status: "success",
        data: articles
    });
});
    