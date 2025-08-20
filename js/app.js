const products = [
  { id: 1, name: "Áo dài truyền thống", type: "Truyền thống", size: "M", color: "Đỏ", price: 200000, image: "images/ao-dai-truyen-thong.jpg" },
  { id: 2, name: "Váy cưới", type: "Cưới", size: "L", color: "Trắng", price: 350000, image: "images/vay-cuoi.jpg" },
  { id: 3, name: "Vest nam", type: "Lịch lãm", size: "L", color: "Đen", price: 250000, image: "images/vest-nam.jpg" },
  { id: 4, name: "Trang phục hóa trang Halloween", type: "Hóa trang", size: "M", color: "Tím", price: 300000, image: "images/halloween.jpg" },
  { id: 5, name: "Váy công chúa", type: "Dạ hội", size: "S", color: "Trắng", price: 380000, image: "images/vay-cong-chua.jpg" },
  { id: 6, name: "Trang phục cổ trang", type: "Cổ trang", size: "M", color: "Xanh", price: 400000, image: "images/co-trang.jpg" },
  { id: 7, name: "Sườn xám hiện đại", type: "Lịch lãm", size: "S", color: "Đỏ", price: 280000, image: "images/suon-xam.jpg" },
  { id: 8, name: "Đầm dạ hội sang trọng", type: "Dạ hội", size: "M", color: "Bạc", price: 500000, image: "images/dam-da-hoi.jpg" },
  { id: 9, name: "Trang phục biểu diễn thiếu nhi", type: "Biểu diễn", size: "XS", color: "Đa sắc", price: 150000, image: "images/trang-phuc-tre-em.jpg" },
];

window.addEventListener("DOMContentLoaded", () => {
  loadFilters();
  renderProducts(products);
  populateBookingSelect();
});

function renderProducts(list) {
  const container = document.getElementById("product-list");
  container.innerHTML = "";
  if (list.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-gray-500 text-lg">Không tìm thấy trang phục nào phù hợp với lựa chọn của bạn.</p>`;
    return;
  }
  list.forEach(p => {
    container.innerHTML += `
      <div class="border border-pink-200 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition duration-300 bg-white">
        <img src="${p.image}" alt="${p.name}" class="w-full h-64 object-cover">
        <div class="p-5">
          <h3 class="text-xl font-bold text-pink-700 mb-2">${p.name}</h3>
          <p class="text-sm text-gray-600 mb-1">Loại: <span class="font-medium">${p.type}</span></p>
          <p class="text-sm text-gray-600 mb-1">Size: <span class="font-medium">${p.size}</span></p>
          <p class="text-sm text-gray-600 mb-3">Màu: <span class="font-medium">${p.color}</span></p>
          <p class="text-lg text-gray-800 font-semibold">Giá thuê: <span class="text-pink-600">${p.price.toLocaleString("vi-VN")} VNĐ</span></p>
        </div>
      </div>
    `;
  });
}

function filterProducts() {
  const type = document.getElementById("filter-type").value;
  const size = document.getElementById("filter-size").value;
  const color = document.getElementById("filter-color").value;

  const filtered = products.filter(p =>
    (type === "-- Chọn loại --" || p.type === type) &&
    (size === "-- Chọn size --" || p.size === size) &&
    (color === "-- Chọn màu --" || p.color === color)
  );

  renderProducts(filtered);
}

function loadFilters() {
  const types = [...new Set(products.map(p => p.type))].sort();
  const sizes = [...new Set(products.map(p => p.size))].sort();
  const colors = [...new Set(products.map(p => p.color))].sort();

  fillOptions("filter-type", types);
  fillOptions("filter-size", sizes);
  fillOptions("filter-color", colors);
}

function fillOptions(id, options) {
  const select = document.getElementById(id);
  select.innerHTML = `<option>-- ${id.includes('type') ? 'Chọn loại' : id.includes('size') ? 'Chọn size' : 'Chọn màu'} --</option>`;
  options.forEach(option => {
    const opt = document.createElement("option");
    opt.value = option;
    opt.textContent = option;
    select.appendChild(opt);
  });
}

function populateBookingSelect() {
  const select = document.getElementById("product-select");
  products.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.name;
    select.appendChild(opt);
  });

  const bookingForm = document.getElementById("booking-form");
  const bookingResult = document.getElementById("booking-result");

  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const productId = document.getElementById("product-select").value;
    const rentDate = document.getElementById("rent-date").value;
    const name = document.getElementById("customer-name").value;
    const email = document.getElementById("customer-email").value;

    bookingResult.innerHTML = `
      <div class='text-green-700'>
        ✅ Cảm ơn <strong>${name}</strong>! Đặt thuê trang phục <strong>${products.find(p => p.id == productId).name}</strong> vào ngày <strong>${rentDate}</strong> đã được ghi nhận.<br>
        <small>Chúng tôi sẽ liên hệ xác nhận qua email <strong>${email}</strong> trong thời gian sớm nhất.</small>
      </div>
    `;
    bookingResult.classList.remove('hidden');
    bookingForm.reset();
    setTimeout(() => {
      bookingResult.classList.add('hidden');
    }, 8000);
  });
}
window.onscroll = function() { scrollFunction() };

function scrollFunction() {
  const scrollToTopBtn = document.getElementById("scrollToTopBtn");
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollToTopBtn.style.display = "block";
  } else {
    scrollToTopBtn.style.display = "none";
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}