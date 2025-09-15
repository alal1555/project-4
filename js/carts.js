
let added_items = JSON.parse(localStorage.getItem("products_in_cart")) || [];

let products_in_cart = localStorage.getItem("products_in_cart")
let products_in_favorite = localStorage.getItem("favorite_items")
let all_products = document.querySelector(".products")
let all_favorits = document.querySelector(".favorits")
let cart = document.querySelector(".shoping_cart")

if (localStorage.getItem("email")){
    cart.remove()
}


if(products_in_cart){
    let item = JSON.parse(products_in_cart);
    draw_cart_products(item);
}

if(products_in_favorite){
    let item = JSON.parse(products_in_favorite);
    draw_favorite_products(item);
}

function draw_cart_products(products){
    let x = products.map((item)=> {
        return `
        <div class="col-12 col-sm-6 col-lg-4" id="cart_card_${item.id}">
            <div class="card h-100 shadow">
                <img src="${item.image_url}" class="card-img-top" alt="...">
                <div class="card-body m-auto text-center">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">Price: $ <span id="price_${item.id}">${item.price * item.qty}</span></p>
                    <p class="card-text">Category: <span>${item.category}</span></p>
                    <button class="btn btn-outline-danger" onClick="remove_from_cart(${item.id})">Remove from Cart</button>
                </div>
                <div class="d-flex justify-content-center p-1 mt-0 fs-3">
                    <i class="far fa-minus-square ms-3 me-2" onclick="update_qty(${item.id}, -1)"></i>
                    <h6 class="me-2 fs-4" id="qty_${item.id}">${item.qty}</h6>
                    <i class="far fa-plus-square" onclick="update_qty(${item.id}, 1)"></i>
                </div>
            </div>
        </div>
        `;
    }).join("");
    all_products.innerHTML = x;
}


function update_qty(id, change) {
    let items = JSON.parse(localStorage.getItem("products_in_cart")) || [];
    let item = items.find(item => item.id === id);
    if (!item) return;

    item.qty += change;

    if (item.qty <= 0) {
        items = items.filter(item => item.id !== id);
        const card = document.getElementById(`cart_card_${id}`);
        if (card) card.remove();
    } else {
        const qtyEl = document.getElementById(`qty_${id}`);
        const priceEl = document.getElementById(`price_${id}`);
        if (qtyEl) qtyEl.innerText = item.qty;
        if (priceEl) priceEl.innerText = `${item.price * item.qty}`;
    }

    localStorage.setItem("products_in_cart", JSON.stringify(items));
    added_items = items; 

    const badge = document.getElementById("badge");
    if (badge) badge.innerText = added_items.length;
    update_cart_total();
}

function update_cart_total() {
    let items = JSON.parse(localStorage.getItem("products_in_cart")) || [];
    let total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalDiv = document.getElementById("cart_total");
    if (totalDiv) totalDiv.innerText = `Total: $${total}`;
}
if (products_in_cart) {
    let items = JSON.parse(products_in_cart);
    draw_cart_products(items);
    update_cart_total();
}


function remove_from_cart(id) {
    let items_in_cart = JSON.parse(localStorage.getItem("products_in_cart")) || [];
    items_in_cart = items_in_cart.filter(item => item.id !== id);
    localStorage.setItem("products_in_cart", JSON.stringify(items_in_cart));
    added_items = items_in_cart;

    draw_cart_products(items_in_cart);
    update_cart_total();
}


function draw_favorite_products(favorits){
    let x = favorits.map((item)=>{
        return `
        <div class="col-12 col-sm-6 col-lg-4">
            <div class="card h-100 shadow">
                <img src="${item.image_url}" class="card-img-top" alt="...">
                <div class="card-body m-auto text-center">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">Price: $ <span>${item.price}</span></p>
                    <p class="card-text">Category: <span>${item.category}</span></p>
                    <i 
                      id="fav_icon_${item.id}" 
                      class="fas fa-heart text-danger" 
                      style=" cursor:pointer;" 
                      onclick="remove_from_favorite(${item.id})">
                    </i>
                </div>
            </div>
        </div>
        `
    }).join("");
    all_favorits.innerHTML = x;
}

function remove_from_favorite(id) {
    let favorite_items = JSON.parse(localStorage.getItem("favorite_items")) || [];
    favorite_items = favorite_items.filter(item => item.id !== id);
    localStorage.setItem("favorite_items", JSON.stringify(favorite_items));
    draw_favorite_products(favorite_items);
}

