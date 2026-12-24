const products = [
  {
    id: 1,
    name: "Cà phê sữa đá",
    desc: "Đậm đà, thơm ngon, đúng vị Việt.",
    price: 35000,
    img: "assets/item-01.jpg",
  },
  {
    id: 2,
    name: "Matcha Latte",
    desc: "Vị trà xanh thanh mát, béo nhẹ.",
    price: 55000,
    img: "assets/item-02.jpg",
  },
  {
    id: 3,
    name: "Bánh Tiramisu",
    desc: "Mềm mịn, hương vị Ý đặc trưng.",
    price: 65000,
    img: "assets/item-03.jpg",
  },
];
let cart = [];
const $ = (id) => document.getElementById(id);
const money = (n) => n.toLocaleString("vi-VN") + " đ";

$("product-list").innerHTML = products
  .map(
    (p) => `
  <div class="col-md-4">
    <div class="card product h-100">
      <img src="${p.img}" alt="${p.name}">
      <div class="card-body d-flex flex-column">
        <h3>${p.name}</h3>
        <p class="text-muted">${p.desc}</p>
        <p class="price">${money(p.price)}</p>
        <button type="button" class="btn btn-coffee mt-auto" data-id="${p.id}">+ Thêm vào giỏ</button>
      </div>
    </div>
  </div>`,
  )
  .join("");

function renderCart() {
  $("cart-body").innerHTML = cart
    .map(
      (i) => `
    <tr>
      <td><img src="${i.img}" alt=""><strong>${i.name}</strong></td>
      <td>${money(i.price)}</td>
      <td><span class="qty">
        <button type="button" data-act="dec" data-id="${i.id}">−</button>${i.qty}
        <button type="button" data-act="inc" data-id="${i.id}">+</button>
      </span></td>
      <td><strong style="color:#97400b">${money(i.price * i.qty)}</strong></td>
      <td><button type="button" class="remove" data-act="del" data-id="${i.id}">Xóa</button></td>
    </tr>`,
    )
    .join("");
  $("cart-count").textContent = cart.reduce((s, i) => s + i.qty, 0);
  $("grand-total").textContent = money(
    cart.reduce((s, i) => s + i.price * i.qty, 0),
  );
}

$("product-list").addEventListener("click", (e) => {
  const p = products.find((x) => x.id === Number(e.target.dataset.id));
  if (!p) return;
  const item = cart.find((i) => i.id === p.id);
  if (item) item.qty++;
  else cart.push({ ...p, qty: 1 });
  $("form-message").innerHTML = "";
  renderCart();
});

$("cart-body").addEventListener("click", (e) => {
  const { act, id } = e.target.dataset;
  const item = cart.find((i) => i.id === Number(id));
  if (!item) return;
  if (act === "inc") item.qty++;
  if (act === "dec" && item.qty > 1) item.qty--;
  if (act === "del") cart = cart.filter((i) => i !== item);
  renderCart();
});

$("clear-cart").addEventListener("click", () => {
  cart = [];
  renderCart();
});

$("checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  let error = "";
  if (!$("fullname").value.trim()) error = "Vui lòng nhập họ tên.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("email").value.trim()))
    error = "Email không hợp lệ.";
  else if (!/^\d{10}$/.test($("phone").value.trim()))
    error = "Số điện thoại phải đủ 10 chữ số.";
  else if (cart.length === 0) error = "Giỏ hàng đang trống.";
  $("form-message").className =
    "mt-2 " + (error ? "text-danger" : "text-success");
  $("form-message").textContent = error || "Đặt hàng thành công!";
});

renderCart();
