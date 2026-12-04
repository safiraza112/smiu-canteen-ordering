/* =========================================================
   SMIU Canteen Ordering - script.js
   Lab 08 (JavaScript), Lab 09 and 11 (jQuery)
   ========================================================= */

/* ---------- 1. DATA (JavaScript array, no database) ---------- */
const menuItems = [
  { id: 1, name: "Chicken Biryani", price: 250, category: "Meals", emoji: "🍛", image: "biryani.jpg" },
  { id: 2, name: "Daal Chawal", price: 180, category: "Meals", emoji: "🍚", image: "daal-chawal.jpg" },
  { id: 3, name: "Chicken Karahi", price: 400, category: "Meals", emoji: "🍲", image: "karahi.jpg" },
  { id: 4, name: "Beef Pulao", price: 260, category: "Meals", emoji: "🍚", image: "pulao.jpg" },
  { id: 5, name: "Chicken Handi", price: 380, category: "Meals", emoji: "🍲", image: "handi.jpg" },
  { id: 6, name: "Aloo Paratha", price: 120, category: "Meals", emoji: "🫓", image: "paratha.jpg" },
  { id: 7, name: "Samosa (2 pcs)", price: 60, category: "Snacks", emoji: "🥟", image: "samosa.jpg" },
  { id: 8, name: "Chicken Roll", price: 150, category: "Snacks", emoji: "🌯", image: "roll.jpg" },
  { id: 9, name: "French Fries", price: 120, category: "Snacks", emoji: "🍟", image: "fries.jpg" },
  { id: 10, name: "Zinger Burger", price: 280, category: "Snacks", emoji: "🍔", image: "burger.jpg" },
  { id: 11, name: "Club Sandwich", price: 220, category: "Snacks", emoji: "🥪", image: "sandwich.jpg" },
  { id: 12, name: "Chicken Nuggets", price: 200, category: "Snacks", emoji: "🍗", image: "nuggets.jpg" },
  { id: 13, name: "Chai", price: 50, category: "Drinks", emoji: "🍵", image: "chai.jpg" },
  { id: 14, name: "Cold Drink", price: 80, category: "Drinks", emoji: "🥤", image: "cold-drink.jpg" },
  { id: 15, name: "Mango Shake", price: 170, category: "Drinks", emoji: "🥭", image: "mango-shake.jpg" },
  { id: 16, name: "Lassi", price: 120, category: "Drinks", emoji: "🥛", image: "lassi.jpg" },
  { id: 17, name: "Iced Coffee", price: 190, category: "Drinks", emoji: "🧋", image: "iced-coffee.jpg" },
  { id: 18, name: "Fresh Lime", price: 90, category: "Drinks", emoji: "🍋", image: "lime.jpg" }
];

// Small SVG icons used for the theme button (changed with .attr("src"))
const sunIcon  = "data:image/svg+xml;utf8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='orange'><circle cx='12' cy='12' r='5'/></svg>");
const moonIcon = "data:image/svg+xml;utf8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='gray'><path d='M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z'/></svg>");

let cart = [];            // items in the cart: { id, name, price, qty }
let isDarkMode = false;   // current theme


/* ---------- 2. FUNCTIONS ---------- */

// Returns the total price of the cart (function WITH a return value)
function calculateTotal(cartItems) {
  let total = 0;
  for (const item of cartItems) {
    total += item.price * item.qty;
  }
  return total;
}

// Returns the number of items in the cart
function countItems(cartItems) {
  let count = 0;
  for (const item of cartItems) {
    count += item.qty;
  }
  return count;
}

// Function WITH parameters: formats a number as a price string
function formatPrice(amount) {
  return "Rs. " + amount;
}

// Returns true if the email looks valid
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Checks the form fields and returns an array of error messages
function validateOrderForm(name, email, password) {
  const errors = [];
  if (name === "" || email === "" || password === "") {
    errors.push("Please fill in all fields (none can be empty).");
  }
  if (email !== "" && !isValidEmail(email)) {
    errors.push("Please enter a valid email address.");
  }
  if (password !== "" && password.length < 6) {
    errors.push("Password must be at least 6 characters long.");
  }
  return errors;
}

// Checks the complaint text and returns an error message ("" means valid)
function validateComplaint(text) {
  if (text === "") { return "Please write your complaint before submitting."; }
  if (text.length < 10) { return "Your complaint is too short (at least 10 characters)."; }
  return "";
}

// Builds the menu cards inside #menuGrid using .append()
function renderMenu(category, searchText) {
  const text = searchText.toLowerCase();
  $("#menuGrid").empty();
  let shown = 0;

  for (const item of menuItems) {
    const matchCategory = (category === "All" || item.category === category);
    const matchSearch = item.name.toLowerCase().includes(text);
    if (matchCategory && matchSearch) {
      const card = `
        <div class="col-sm-6 col-xl-4">
          <div class="card menu-card h-100 text-center">
            <div class="food-img-wrap">
              <span class="food-emoji">${item.emoji}</span>
              <img src="images/${item.image}" alt="${item.name}" class="food-img" onerror="this.remove()">
            </div>
            <div class="card-body d-flex flex-column">
              <h6 class="card-title">${item.name}</h6>
              <span class="badge text-bg-secondary align-self-center mb-2">${item.category}</span>
              <p class="fw-bold mt-auto">${formatPrice(item.price)}</p>
              <button class="btn btn-primary btn-sm add-btn" data-id="${item.id}">Add to cart</button>
            </div>
          </div>
        </div>`;
      $("#menuGrid").append(card);
      shown++;
    }
  }
  $("#menuGrid .col-sm-6").hide().fadeIn(300);       // effect: fadeIn
  $("#noResults").toggle(shown === 0);
}

// Updates total, count and button states
function updateSummary() {
  const total = calculateTotal(cart);
  const count = countItems(cart);
  $("#cartTotal").text(formatPrice(total));
  $("#modalTotal").text(formatPrice(total));
  $("#cartCount").text(count);
  $("#emptyMsg").toggle(cart.length === 0);
  $("#checkoutBtn").prop("disabled", cart.length === 0);   // .prop()
  $("#clearBtn").prop("disabled", cart.length === 0);
}

// Adds an item to the cart by its id
function addToCart(id) {
  const food = menuItems.find(function (m) { return m.id === id; });
  const existing = cart.find(function (c) { return c.id === id; });

  if (existing) {
    existing.qty++;
    $("#cartList li[data-id='" + id + "'] .qty").text(existing.qty);
  } else {
    cart.push({ id: food.id, name: food.name, price: food.price, qty: 1 });
    const row = `
      <li class="list-group-item d-flex justify-content-between align-items-center px-0" data-id="${food.id}">
        <div class="d-flex align-items-center gap-2">
          <img src="images/${food.image}" alt="${food.name}" class="cart-thumb" onerror="this.replaceWith(document.createTextNode('${food.emoji}'))">
          <span>${food.name} x <span class="qty">1</span><br>
            <small class="text-muted">${formatPrice(food.price)} each</small></span>
        </div>
        <button class="btn btn-outline-danger btn-sm remove-btn" aria-label="Remove ${food.name}">&times;</button>
      </li>`;
    $(row).hide().appendTo("#cartList").fadeIn(250);   // .append-style add + fadeIn
  }
  updateSummary();
  // effect: animate the badge so the user sees the change
  $("#cartCount").animate({ fontSize: "1.3rem" }, 120).animate({ fontSize: "0.75rem" }, 120);
}

// Removes an item from the cart by its id
function removeFromCart(id) {
  cart = cart.filter(function (c) { return c.id !== id; });
  updateSummary();
}

// Switches between light and dark theme
function applyTheme(dark) {
  $("html").attr("data-bs-theme", dark ? "dark" : "light");      // .attr()
  $("#themeIcon").attr("src", dark ? sunIcon : moonIcon);        // .attr() image source
  $("#themeLabel").text(dark ? "Light mode" : "Dark mode");
}


/* ---------- 3. jQUERY READY + EVENTS ---------- */
$(document).ready(function () {

  // Initial setup
  // Effect: count the home page numbers up from 0 using .animate()
  $(".stat-number").each(function () {
    const target = Number($(this).attr("data-target"));
    const box = $(this);
    $({ n: 0 }).animate({ n: target }, {
      duration: 1500,
      step: function () { box.text(Math.floor(this.n)); },
      complete: function () { box.text(target); }
    });
  });
  applyTheme(isDarkMode);
  renderMenu("All", "");
  updateSummary();
  $("footer small").first().css("opacity", "0.85");        // tag + :first style selector
  $("a[target='_self']").attr("target", "_blank");          // attribute selector + .attr(): open in new tab

  // EVENT 1 (click): add to cart - delegated because cards are created dynamically
  $("#menuGrid").on("click", ".add-btn", function () {
    addToCart(Number($(this).attr("data-id")));
  });

  // EVENT 2 (click): remove one item with fadeOut + .remove()
  $("#cartList").on("click", ".remove-btn", function () {
    const row = $(this).closest("li");
    const id = Number(row.attr("data-id"));
    removeFromCart(id);
    row.fadeOut(250, function () { $(this).remove(); });
  });

  // Clear whole cart
  $("#clearBtn").on("click", function () {
    cart = [];
    $("#cartList li").fadeOut(200, function () { $(this).remove(); });
    updateSummary();
  });

  // EVENT 3 (input): live search
  $("#searchBox").on("input", function () {
    renderMenu($("#categoryFilter").val(), $(this).val());
  });

  // EVENT 4 (change): category filter
  $("#categoryFilter").on("change", function () {
    renderMenu($(this).val(), $("#searchBox").val());
  });

  // EVENT 5 (mouseover / mouseout): highlight cards
  $("#menuGrid").on("mouseover", ".menu-card", function () { $(this).addClass("highlight"); });
  $("#menuGrid").on("mouseout", ".menu-card", function () { $(this).removeClass("highlight"); });

  // Effect: slideToggle for pickup info
  $("#toggleTips").on("click", function () {
    $("#tipsBox").slideToggle(250);
  });

  // Dark mode toggle (own feature)
  $("#themeToggle").on("click", function () {
    isDarkMode = !isDarkMode;
    applyTheme(isDarkMode);
  });

  // Clear errors while typing again
  $("#orderForm input").on("input", function () {
    $("#formErrors").slideUp(150);
  });

  // Complaint box (footer) - submit event with validation
  $("#complaintForm").on("submit", function (event) {
    event.preventDefault();
    const message = validateComplaint($("#complaintText").val().trim());
    $("#complaintSuccess").hide();
    if (message !== "") {
      $("#complaintError").text(message).slideDown(200);
      return;
    }
    $("#complaintError").hide();
    $("#complaintSuccess").fadeIn(300);
    this.reset();
  });

  // EVENT 6 (submit): validate the form
  $("#orderForm").on("submit", function (event) {
    event.preventDefault();                       // stop normal submit
    const name = $("#fullName").val().trim();
    const email = $("#email").val().trim();
    const password = $("#password").val();

    const errors = validateOrderForm(name, email, password);

    if (errors.length > 0) {
      // show errors on the page (not alert())
      $("#formErrors").html(errors.join("<br>")).slideDown(200);
      return;
    }

    // success: close modal, show success alert, empty the cart
    const total = calculateTotal(cart);
    bootstrap.Modal.getInstance(document.getElementById("checkoutModal")).hide();
    $("#orderAlertText").text("Thank you " + name + "! Your order of " + formatPrice(total) +
                              " is placed. Confirmation sent to " + email + ".");
    $("#orderAlert").fadeIn(300);
    cart = [];
    $("#cartList").empty();
    updateSummary();
    this.reset();
    $("#formErrors").hide();
  });
});
