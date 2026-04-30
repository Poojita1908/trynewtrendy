const productList = document.getElementById("product-list");

function getRandomLikes() {
    return Math.floor(Math.random() * 2000) + 100;
}

// Load saved likes
function loadLikes(id) {
    const saved = localStorage.getItem("likes-" + id);
    return saved ? parseInt(saved) : null;
}

// Save likes
function saveLikes(id, likes) {
    localStorage.setItem("likes-" + id, likes);
}

function renderProducts(products) {
    productList.innerHTML = "";

    products.forEach(product => {

        // restore or generate likes
        let likes = loadLikes(product.id);

        if (likes === null) {
            likes = getRandomLikes();
            saveLikes(product.id, likes);
        }

        product.likes = likes;

        let badge = "";
        if (product.likes > 1500) {
            badge = "<p style='color:red;font-weight:bold;'>🔥 Trending</p>";
        }

        const item = document.createElement("div");
        item.classList.add("product");

        item.innerHTML = `
            <img src="${product.image}" style="width:100%; height:150px; object-fit:contain;">
            <h3>${product.title.slice(0, 20)}</h3>
            <p class="price">₹${Math.round(product.price * 80)}</p>
            <p id="likes-${product.id}">❤️ ${product.likes} likes</p>
            <button onclick="likeProduct(${product.id})">❤️ Like</button>
            ${badge}
        `;

        productList.appendChild(item);
    });
}

function likeProduct(id) {
    const product = window.productsData.find(p => p.id === id);

    product.likes++;

    // save to local storage
    saveLikes(id, product.likes);

    document.getElementById(`likes-${id}`).innerText =
        `❤️ ${product.likes} likes`;
}

window.productsData = [];

fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        window.productsData = data;
        renderProducts(data);
    });