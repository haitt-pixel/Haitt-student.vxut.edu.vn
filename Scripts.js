// Dữ liệu sản phẩm giả lập
const productsData = {
    "1": {
        title: "Đệm Foam Nhật Bản",
        price: "4.500.000đ",
        desc: "Đệm Foam cao cấp sử dụng công nghệ nén mật độ cao, giúp nâng đỡ xương sống tối ưu và tạo cảm giác êm ái như đang nằm trên mây.",
        img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=600"
    },
    "2": {
        title: "Bộ Chăn Ga Lụa Tencel",
        price: "1.200.000đ",
        desc: "Chất liệu lụa Tencel từ gỗ bạch đàn tự nhiên, siêu mát tay, thấm hút mồ hôi cực tốt, phù hợp cho cả làn da nhạy cảm nhất.",
        img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=600"
    }
};

const modal = document.getElementById("productModal");
const closeBtn = document.querySelector(".close-btn");

// Mở Modal khi click vào card
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        const data = productsData[id];

        document.getElementById("modalTitle").innerText = data.title;
        document.getElementById("modalPrice").innerText = data.price;
        document.getElementById("modalDesc").innerText = data.desc;
        document.getElementById("modalImg").src = data.img;

        modal.style.display = "block";
    });
});

// Đóng Modal
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; };

// Nút Đặt hàng bên trong modal sẽ đóng modal và cuộn xuống form
document.querySelector('.close-modal-action').addEventListener('click', () => {
    modal.style.display = "none";
});

// Xử lý Form Submit (như cũ)
document.getElementById('contact-form').onsubmit = (e) => {
    e.preventDefault();
    alert("Cảm ơn bạn! Tư vấn viên của T&N sẽ sớm liên hệ.");
};