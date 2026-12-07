/* 
THEME: Schools  */


function SuperDuperLuxuriousElonHuskyStore() {
    const items = [
        {
            name: "MIT",
            tuition: 67140,
            students: 12000,
            location: "Cambridge",
            type: "Private"
        }, //https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUGfOevxFXhb0g1zGKIzTGZXtG-WGF7pzt0TPU6SgUVQ&s=10
        {
            name: "Harvard",
            tuition: 68440,
            students: 25000,
            location: "Cambridge",
            type: "Ivy"
        },
        {
            name: "Stanford",
            tuition: 68570,
            students: 7346,
            location: "Stanford",
            type: "Private"
        },
        {
            name: "Cornell",
            tuition: 71000,
            students: 26000,
            location: "Ithaca",
            type: "Ivy"
        },
        {
            name: "UCBerkeley",
            tuition: 57000,
            students: 46000,
            location: "Berkeley",
            type: "Public"
        },
        {
            name: "Princeton",
            tuition: 68450,
            students: 9200,
            location: "Princeton",
            type: "Ivy"
        },
        {
            name: "Columbia",
            tuition: 71845,
            students: 35000,
            location: "NYC",
            type: "Ivy"
        },
        {
            name: "Caltech",
            tuition: 71230,
            students: 13600,
            location: "Pasadena",
            type: "Private"
        },
        {
            name: "UPENN",
            tuition: 73980,
            students: 29000,
            location: "Philadelphia",
            type: "Ivy"
        },
        {
            name: "Yale",
            tuition: 72500,
            students: 15000,
            location: "New Haven",
            type: "Ivy"
        },
        {
            name: "DukeUNI",
            tuition: 76350,
            students: 18000,
            location: "Durham",
            type: "Private"
        },
        {
            name: "JohnHopkinsUNI",
            tuition: 69170,
            students: 33000,
            location: "Baltimore",
            type: "Private"
        },
        {
            name: "ChicagoUNI",
            tuition: 71850,
            students: 19000,
            location: "Chicago",
            type: "Private"
        },
        {
            name: "NorthWestUNI",
            tuition: 73060,
            students: 24000,
            location: "Evanston",
            type: "Private"
        },
        {
            name: "Dartmouth",
            tuition: 72390,
            students: 7000,
            location: "Hanover",
            type: "Ivy"
        },
        {
            name: "CarnegieMellon",
            tuition: 65000,
            students: 16000,
            location: "Pittsburgh",
            type: "Private"
        },
        {
            name: "BrownUNI",
            tuition: 71000,
            students: 11000,
            location: "Providence",
            type: "Ivy"
        },
        {
            name: "RiceUNI",
            tuition: 63000,
            students: 9000,
            location: "Houston",
            type: "Private"
        },
        {
            name: "VanderbiltUNI",
            tuition: 67000,
            students: 14000,
            location: "Nashville",
            type: "Private"
        },
        {
            name: "UCLA",
            tuition: 56000,
            students: 49000,
            location: "Los Angeles",
            type: "Public"
        },
        {
            name: "NotreDame",
            tuition: 67000,
            students: 13000,
            location: "Notre Dame",
            type: "Private"
        },
        {
            name: "UVA",
            tuition: 65220,
            students: 27000,
            location: "Charlottesville",
            type: "Public"
        },
        {
            name: "UNC",
            tuition: 49600,
            students: 32000,
            location: "Chapel Hill",
            type: "Public"
        },
        {
            name: "GeorgiaTech",
            tuition: 36120,
            students: 53000,
            location: "Atlanta",
            type: "Public"
        }
    ];


    return items;
}

const universities = SuperDuperLuxuriousElonHuskyStore();

const cart = [];

function getCardValue(card, label) {
    const field = Array.from(card.querySelectorAll(":scope > a")).find((link) =>
        link.textContent.trim().toLowerCase().startsWith(`${label.toLowerCase()}:`)
    );
    return field?.textContent.split(":").slice(1).join(":").trim() ?? "";
}

function filterByCat(category) {
    const selectedCategory = category.trim().toLowerCase();

    document.querySelectorAll(".container > .card").forEach((card) => {
        const cardCategory = getCardValue(card, "Type").toLowerCase();
        card.style.display =
            selectedCategory === "all" || selectedCategory === cardCategory ? "" : "none";
    });
}

const filterButtons = document.querySelectorAll(".filter-button");
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterByCat(button.dataset.filter);
        filterButtons.forEach((filterButton) => {
            filterButton.setAttribute("aria-pressed", String(filterButton === button));
        });
    });
});
filterByCat("all");


function AddToCart(item) {
    const currentItem = cart.find((cartItem) => cartItem.name === item.name);

    if (currentItem) {
        if (currentItem.qty >= item.stock) {
            return false;
        }
        currentItem.qty++;
    } else {
        if (item.stock <= 0) {
            return false;
        }
        cart.push({
            name: item.name,
            price: item.tuition,
            qty: 1,
            stock: item.stock
        });
    }

    return true;
}

function calculateTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function removeFromCart(name) {
    const item = cart.find((cartItem) => cartItem.name === name);
    if (item) {
        item.qty--;
        if (item.qty === 0) {
            cart.splice(cart.indexOf(item), 1);
        }
    }
}

const totalDisplay = document.querySelector("#cart-total");
const cartItemsDisplay = document.querySelector("#cart-items");
const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

function renderCart() {
    totalDisplay.textContent = formatCurrency(calculateTotal());
    cartItemsDisplay.replaceChildren();

    if (cart.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "empty-cart";
        emptyMessage.textContent = "No schools added yet.";
        cartItemsDisplay.append(emptyMessage);
        return;
    }

    cart.forEach((item) => {
        const row = document.createElement("li");
        const details = document.createElement("span");
        details.textContent =
            `${item.name} x ${item.qty} — ${formatCurrency(item.price * item.qty)}`;

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-button";
        removeButton.textContent = "Remove one";
        removeButton.setAttribute("aria-label", `Remove one ${item.name} from cart`);
        removeButton.addEventListener("click", () => {
            removeFromCart(item.name);
            renderCart();
            updateBuyButtons();
        });

        row.append(details, removeButton);
        cartItemsDisplay.append(row);
    });
}

const buyButtons = [];

function updateBuyButtons() {
    buyButtons.forEach(({ button, name, stock }) => {
        const cartItem = cart.find((item) => item.name === name);
        const soldOut = cartItem?.qty >= stock;
        button.textContent = soldOut ? "Stock limit reached" : "Buy this school";
        button.setAttribute("aria-disabled", String(Boolean(soldOut)));
    });
}

document.querySelectorAll(".container > .card").forEach(card => {
    const name = getCardValue(card, "Name");
    const tuition = Number(getCardValue(card, "Price").replace(/[^\d]/g, ""));
    const stock = Number(getCardValue(card, "Stock").replace(/[^\d]/g, ""));
    const buyButton = card.querySelector(".butn");

    if (!buyButton) {
        return;
    }

    buyButton.textContent = "Buy this school";
    buyButton.setAttribute("role", "button");
    buyButton.setAttribute("tabindex", "0");
    buyButton.setAttribute("aria-disabled", "false");
    const addSchool = () => {
        if (AddToCart({ name, tuition, stock })) {
            renderCart();
            updateBuyButtons();
        }
    };

    buyButton.addEventListener("click", (event) => {
        event.preventDefault();
        addSchool();
    });
    buyButton.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            addSchool();
        }
    });
    buyButtons.push({ button: buyButton, name, stock });
});

renderCart();
updateBuyButtons();

/* const box = document.querySelector(".box");
box.style.backgroundColor = "red";
const header = document.getElementById("color");
const btn = document.querySelector("#btn");
let x = 0;

function rgb() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  header.textContent = `Clicked ${x} rgb(${r}, ${g}, ${b})`;
}
function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card">
        <h2 class="card-header">${item.name}</h2>
        <img src="${item.img}" alt="" />
        <p>filler filler filler</p>
      </div> `,
  );
}
inject("wohja");

btn.addEventListener("click", function () {
  x++;
  rgb();
}); */
/* function multipleChoice(n, correct, response){
    grade = 0
    for(let i = 0; i <correct.length; i++){
        if(correct[i] === response[i]){
            grade++;
        }
    }
    return grade;
}

multipleChoice(3,"CAB","BCE");



function notCovid(n, rate, target) {
    let day = 0;
    let infected = 0;
    while(infected<= target) {
        day++;
        infected = infected + infected * rate;
    }
    return (infected);
    }
} */