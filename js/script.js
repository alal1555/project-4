
let all_products = document.querySelector(".products");
let cart_products_div = document.querySelector(".cart_products div");
let badge = document.querySelector("#badge");

let products = [
    {
        id:1,
        title:"AuraWatch",
        price:200,
        image_url:"images/1smartwatch.png",
        category:"Watches"
    },
    {
        id:2,
        title:"VibeWear Speaker",
        price:150,
        image_url:"images/2bluetooth_speaker.png",
        category:"Speakers"
    },
    {
        id:3,
        title:"Luxury Smart Ring",
        price:100,
        image_url:"images/3smart_ring.png",
        category:"Rings"
    },
    {
        id:4,
        title:"UrbanCharge Backpack",
        price:100,
        image_url:"images/4smart_backpack.png",
        category:"Bags"
    },
    {
        id:5,
        title:"SonicStyle Buds",
        price:100,image_url:"images/5earbuds.png",
        category:"Speakers"
    },
    {
        id:6,
        title:"ThermoChic Scarf",
        price:90,image_url:"images/6heated_scarf.png",
        category:"Wears"
    },
    {
        id:7,
        title:"FrameSense Display",
        price:80,image_url:"images/7digital_photo_frame.png",
        category:"Accessories"
    },
    {
        id:8,
        title:"LumiGlam Mirror",
        price:110,image_url:"images/8makeup_mirror.png",
        category:"Mirrors"
    },
    {
        id:9,
        title:"PureGlow Sanitizer",
        price:90,image_url:"images/9uv_sanitizing_box.png",
        category:"Accessories"
    }
];


let added_items = JSON.parse(localStorage.getItem("products_in_cart")) || [];
let favorite_items = JSON.parse(localStorage.getItem("favorite_items")) || [];


function draw_items(list = products) {  
    let x = list.map(item => {
        let in_cart = added_items.some(ci => ci.id === item.id);
        let in_fav = favorite_items.some(fi => fi.id === item.id);

        return `
        <div class="col-12 col-sm-6 col-lg-4">
            <div class="card h-100 shadow">
                <img src="${item.image_url}" class="card-img-top" alt="...">
                <div class="card-body m-auto text-center">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">Price: $<span>${item.price}</span></p>
                    <p class="card-text">Category: <span>${item.category}</span></p>

                    <i id="fav_icon_${item.id}" 
                       class="fas fa-heart me-2" 
                       style="color:${in_fav ? 'red' : 'black'}; cursor:pointer;" 
                       onclick="toggle_favorite(${item.id})">
                    </i>

                    <button id="cart_button_add_${item.id}" class="btn btn-outline-dark" 
                        style="display:${in_cart ? 'none' : 'inline'};" 
                        onclick="add_to_cart(${item.id})">Add to Cart
                    </button>
                
                    <button id="cart_button_remove_${item.id}" class="btn btn-danger" 
                        style="display:${in_cart ? 'inline' : 'none'};" 
                        onclick="remove_from_cart(${item.id})">Remove from Cart
                    </button>
                </div>
            </div>
        </div>
        `;
    }).join("");

    all_products.innerHTML = x;
}


function render_cart_item(item) {
    let cartHTML = `
    <div class="card bg-light mb-1 shadow" id="cart_item_${item.id}">
        <div class="d-flex justify-content-between p-2">
            <p class="me-2 fs-5">${item.title}</p>
            <p id="price_${item.id}">$${item.price * item.qty}</p>
        </div>
        <div class="d-flex justify-content-start p-1 mt-0 fs-3">
            <i class="far fa-minus-square ms-3 me-2" onclick="update_qty(${item.id}, -1)"></i>
            <h6 class="me-2 fs-4" id="qty_${item.id}">${item.qty}</h6>
            <i class="far fa-plus-square" onclick="update_qty(${item.id}, 1)"></i>
        </div>
    </div>
    `;
    cart_products_div.innerHTML += cartHTML;
}


function load_cart_on_page() {
    cart_products_div.innerHTML = "";
    added_items.forEach(item => {
        render_cart_item(item);
    });
    badge.style.display = "block";
    badge.innerHTML = added_items.length;
}


function add_to_cart(id) {
    let choosen_item = products.find(item => item.id === id);
    choosen_item.qty = 1;

    added_items.push(choosen_item);
    localStorage.setItem("products_in_cart", JSON.stringify(added_items));

    document.getElementById(`cart_button_add_${id}`).style.display = "none";
    document.getElementById(`cart_button_remove_${id}`).style.display = "inline";

    render_cart_item(choosen_item);

    badge.style.display = "block";
    badge.innerHTML = added_items.length;
}


function update_qty(id, change) {
    let item = added_items.find(item => item.id === id);
    if (!item) return;

    item.qty += change;

    if (item.qty <= 0) {
        added_items = added_items.filter(item => item.id !== id);
        document.getElementById(`cart_item_${id}`).remove();
        document.getElementById(`cart_button_add_${id}`).style.display = "inline";
        document.getElementById(`cart_button_remove_${id}`).style.display = "none";
    } else {
        document.getElementById(`qty_${id}`).innerText = item.qty;
        document.getElementById(`price_${id}`).innerText = `$${item.price * item.qty}`;
    }

    localStorage.setItem("products_in_cart", JSON.stringify(added_items));
    badge.innerHTML = added_items.length;
}


function remove_from_cart(id) {
    added_items = added_items.filter(item => item.id !== id);
    localStorage.setItem("products_in_cart", JSON.stringify(added_items));

    document.getElementById(`cart_item_${id}`)?.remove();
    document.getElementById(`cart_button_add_${id}`).style.display = "inline";
    document.getElementById(`cart_button_remove_${id}`).style.display = "none";

    badge.innerHTML = added_items.length;
    badge.style.display = "block";

}


function toggle_favorite(id) {
    let item = products.find(item => item.id === id);
    let index = favorite_items.findIndex(favItem => favItem.id === id);

    if (index === -1) {
        favorite_items.push(item);
    } else {
        favorite_items.splice(index, 1);
    }

    localStorage.setItem("favorite_items", JSON.stringify(favorite_items));
    draw_items();
}



let cart_icon = document.querySelector(".shoping_cart");
let cart_products = document.querySelector(".cart_products");


cart_icon.addEventListener("click", () => {
    cart_products.style.display = (cart_products.style.display === "block") ? "none" : "block";
});

cart_products.addEventListener("click", (e) => {
    e.stopPropagation();
});

draw_items();
load_cart_on_page();




let searchInput = document.querySelector("#search");
let searchSelect = document.querySelector("#autoSizingSelect");

function filter_items() {
    let query = searchInput.value.toLowerCase();
    let criteria = searchSelect.value; 

    let filtered = products.filter(item => {
        if (criteria === "Search by Product Name") {
            return item.title.toLowerCase().includes(query);
        } else if (criteria === "Search by Category") {
            return item.category.toLowerCase().includes(query);
        } else {
            return true;
        }
    });

    
    draw_items(filtered);
}
searchInput.addEventListener("input", filter_items);
searchSelect.addEventListener("change", filter_items);