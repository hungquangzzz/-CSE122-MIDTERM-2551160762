// Bài thi CSE122: viết JavaScript tại đây.
let cartCount = 0;
function addToCart() {
  cartCount = cartCount + 1;
  document.getElementById("GioHang").textContent = cartCount;
}

document.getElementById("checkout").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("TenKH").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("SDT").value.trim();

  if (name === "" || email === "" || phone === "") {
    alert("Vui lòng nhập đầy đủ họ tên, email và số điện thoại!");
    return;
  }

  alert("Đã đặt gói tập thành công! Cảm ơn " + name + " đã đặt gói tập tại Fitlife.");

  document.getElementById("checkout").reset();
});