const products = [

{
name:"Wireless Headphones",
price:1999,
category:"Electronics",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
},

{
name:"Smart Watch",
price:2999,
category:"Electronics",
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
},

{
name:"Java Programming Book",
price:599,
category:"Books",
image:"https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500"
},

{
name:"Web Development Book",
price:799,
category:"Books",
image:"https://images.unsplash.com/photo-1544717305-2782549b5136?w=500"
},

{
name:"Men's Jacket",
price:1499,
category:"Fashion",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
},

{
name:"Sports Shoes",
price:2499,
category:"Fashion",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
}

];

const productContainer =
document.getElementById("productContainer");

const categoryFilter =
document.getElementById("categoryFilter");

const sortPrice =
document.getElementById("sortPrice");

const searchInput =
document.getElementById("searchInput");

const favoriteList =
document.getElementById("favoriteList");

const cartCount =
document.getElementById("cartCount");

const productCount =
document.getElementById("productCount");

const toast =
document.getElementById("toast");

let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

cartCount.innerText = cart.length;

function showToast(text){

toast.innerText = text;

toast.classList.add("showToast");

setTimeout(()=>{

toast.classList.remove("showToast");

},2000);

}

function displayProducts(productArray){

productContainer.innerHTML = "";

productCount.innerText =
`Showing ${productArray.length} Products`;

productArray.forEach(product=>{

const card =
document.createElement("div");

card.classList.add("product-card");

card.innerHTML = `

<img src="${product.image}" alt="${product.name}">

<h3>${product.name}</h3>

<p>⭐⭐⭐⭐⭐</p>

<p>${product.category}</p>

<p>₹${product.price}</p>

<button onclick="addToCart('${product.name}')">
🛒 Add To Cart
</button>

<button onclick="addFavorite('${product.name}')">
❤️ Favorite
</button>

`;

productContainer.appendChild(card);

});

}

function addToCart(productName){

cart.push(productName);

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

cartCount.innerText =
cart.length;

showToast(
"🛒 Product Added To Cart"
);

}

function addFavorite(productName){

if(favorites.includes(productName)){

showToast(
"⚠️ Already In Favorites"
);

return;

}

favorites.push(productName);

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

displayFavorites();

showToast(
"❤️ Added To Favorites"
);

}

function displayFavorites(){

favoriteList.innerHTML = "";

favorites.forEach((item,index)=>{

const li =
document.createElement("li");

li.innerHTML = `

${item}

<button onclick="removeFavorite(${index})">
❌ Remove
</button>

`;

favoriteList.appendChild(li);

});

}

function removeFavorite(index){

favorites.splice(index,1);

localStorage.setItem(
"favorites",
JSON.stringify(favorites)
);

displayFavorites();

showToast(
"❌ Favorite Removed"
);

}

document
.getElementById("clearBtn")
.addEventListener("click",()=>{

favorites = [];

localStorage.removeItem("favorites");

displayFavorites();

showToast(
"🗑 Favorites Cleared"
);

});

categoryFilter.addEventListener(
"change",
applyFilters
);

sortPrice.addEventListener(
"change",
applyFilters
);

searchInput.addEventListener(
"keyup",
applyFilters
);

function applyFilters(){

let filtered =
[...products];

if(categoryFilter.value !== "all"){

filtered =
filtered.filter(product=>

product.category ===
categoryFilter.value

);

}

if(searchInput.value){

filtered =
filtered.filter(product=>

product.name
.toLowerCase()
.includes(
searchInput.value
.toLowerCase()
)

);

}

if(sortPrice.value === "low"){

filtered.sort(
(a,b)=>a.price-b.price
);

}

if(sortPrice.value === "high"){

filtered.sort(
(a,b)=>b.price-a.price
);

}

displayProducts(filtered);

}

displayProducts(products);

displayFavorites();