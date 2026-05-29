

let favorites = [];
let cart = [];

document.querySelectorAll('.fa-heart').forEach((btn) => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    let productName = this.closest('.box').querySelector('h3').innerText;

    if (!favorites.includes(productName)) {
      favorites.push(productName);
      alert(productName + " تمت إضافته للمفضلة ❤️");
    } else {
      alert(productName + " موجود بالفعل في المفضلة!");
    }

    console.log("Favorites:", favorites);
  });
});


document.querySelectorAll('.cart-btn').forEach((btn) => {
  btn.addEventListener('click', function(e) {
    e.preventDefault();
    let productName = this.closest('.box').querySelector('h3').innerText;

    cart.push(productName);
    alert(productName + " تمت إضافته للسلة 🛒");

    console.log("Cart:", cart);
  });
});
