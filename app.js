const menuItems = [
    // Drinks & Beverages
    { id: 1, name: "Tomato Juice", price: 35, category: "Drinks & Beverages" },
    { id: 2, name: "Shirley Temple", price: 240, category: "Drinks & Beverages", recipe: "1x Grenadine, 1x Sprunk, 1x Cherry" },
    { id: 3, name: "Meteor Beer", price: 65, category: "Drinks & Beverages" },
    { id: 4, name: "Piswasser", price: 85, category: "Drinks & Beverages" },
    { id: 5, name: "Benedict Beer", price: 100, category: "Drinks & Beverages" },
    { id: 6, name: "Logger Beer", price: 120, category: "Drinks & Beverages" },
    { id: 7, name: "Dusseldorf Beer", price: 150, category: "Drinks & Beverages" },
    { id: 8, name: "Patriot Beer", price: 180, category: "Drinks & Beverages" },
    { id: 9, name: "Barracho Beer", price: 200, category: "Drinks & Beverages" },
    { id: 10, name: "Pina Colada", price: 250, category: "Drinks & Beverages", recipe: "1x Rum, 1x Coconut, 1x Pineapple" },
    { id: 11, name: "Tequila Shot", price: 150, category: "Drinks & Beverages" },
    { id: 12, name: "Margarita", price: 300, category: "Drinks & Beverages", recipe: "1x Orange, 1x Sugar, 1x Tequila, 2x Lime" },
    { id: 28, name: "Mojito", price: 250, category: "Drinks & Beverages", recipe: "1x Mint Leaves, 1x Sprunk, 1x Lime, 1x Rum, 1x Sugar" },
    { id: 29, name: "Virgin Mojito", price: 200, category: "Drinks & Beverages", recipe: "1x Mint Leaves, 1x Sugar, 1x Sprunk, 2x Lime" },
    { id: 30, name: "Bloody Mary", price: 280, category: "Drinks & Beverages", recipe: "1x Vodka, 1x Salt, 1x Chili, 1x Lemon, 1x Tomato Juice" },
    { id: 31, name: "Whiskey Sour", price: 300, category: "Drinks & Beverages", recipe: "1x Eggs, 1x Whiskey, 1x Lemon, 1x Sugar" },
    { id: 32, name: "Old Fashioned", price: 300, category: "Drinks & Beverages", recipe: "1x Angostura Bitters, 1x Whiskey, 1x Orange, 1x Sugar" },
    { id: 33, name: "Rainbow Rush", price: 250, category: "Drinks & Beverages", recipe: "1x Skittles, 1x Vodka, 1x Sprunk" },
    { id: 34, name: "Salty Pigeon", price: 250, category: "Drinks & Beverages", recipe: "1x Cocoa Powder, 1x Pigeon Milk, 1x Vodka, 1x Salt" },
    
    // Cooked Food
    { id: 13, name: "Hot Dog", price: 30, category: "Cooked Food" },
    { id: 14, name: "Ham Sandwich", price: 30, category: "Cooked Food" },
    { id: 15, name: "Nachos", price: 60, category: "Cooked Food" },

    // Chakna
    { id: 18, name: "Chips", price: 20, category: "Chakna" },
    { id: 19, name: "Lime", price: 12, category: "Chakna" },
    { id: 20, name: "Peanuts", price: 20, category: "Chakna" },
    { id: 21, name: "Olive", price: 20, category: "Chakna" },
    { id: 22, name: "S'mores", price: 20, category: "Chakna" },
    { id: 23, name: "Skittles", price: 20, category: "Chakna" },

    // Combo Meals
    { id: 24, name: "Halka Pinik", price: 350, category: "Combo Meals", recipe: "2x Margarita, 2x Nachos, 2x Hot Dog" },
    { id: 25, name: "Broken Meal", price: 550, category: "Combo Meals", recipe: "2x Jameson, 2x Vodka, 2x Ham Sandwich, 2x Chips" },
    { id: 26, name: "Special Dizz", price: 750, category: "Combo Meals", recipe: "2x Whiskey Sour, 2x Rainbow Rush, 2x Mojito, 2x Ham Sandwich, 2x Hot Dog" },
    { id: 27, name: "Party Monster", price: 999, category: "Combo Meals", recipe: "4x Shirley Temple, 4x Bloody Mary, 4x Absinthe, 4x Lime, 2x Ham Sandwich, 2x Hot Dog, 2x Nachos" }
];

let cart = [];
let isOnDuty = false;
let dutyStartTime = null;
let currentStaff = "";
let discountPercent = 0;
let staffStats = JSON.parse(localStorage.getItem('tequilala_stats')) || {};
let staffList = (JSON.parse(localStorage.getItem('tequilala_staff')) || []).filter(name => {
    const n = name.toLowerCase();
    return n !== "steve" && n !== "arnob" && n !== "steve arnob";
});

const WEBHOOKS = {
    ON_DUTY: "https://discord.com/api/webhooks/1503036806655119592/HI3qiKwHDhe19Ex8xuMgIDdAzEkLDCYGDIx3FwL01Bk0CfoBlg7mnWAlAUQ0ZfvsGNoC",
    BILL: "https://discord.com/api/webhooks/1503036991825117354/_gYvRRdqh9F_RU_Z8OUot8xwAHI6zKKLvzEr0Eqan7S2sK7IIom-7AAFfkJQ6rHbV0-r"
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadStaffList();
    renderMenu();
    setupEventListeners();
});

function loadStaffList() {
    const select = document.getElementById('staff-select');
    select.innerHTML = '<option value="" disabled selected>Select Staff Member</option>';
    staffList.forEach(name => {
        const option = document.createElement('option');
        option.value = name;
        option.text = name;
        select.add(option);
    });
}

function renderMenu(filter = 'all', search = '') {
    const container = document.getElementById('menu-items-container');
    container.innerHTML = '';

    const filtered = menuItems.filter(item => {
        const matchesCategory = filter === 'all' || item.category === filter;
        const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.innerHTML = `
            <h3>${item.name}</h3>
            ${item.recipe ? `<p class="recipe-text">${item.recipe}</p>` : ''}
            <p class="price">$${item.price}</p>
        `;
        div.onclick = () => addToCart(item);
        container.appendChild(div);
    });
}

function setupEventListeners() {
    // Search
    document.getElementById('menu-search').addEventListener('input', (e) => {
        const activeCat = document.querySelector('.category-btn.active').dataset.category;
        renderMenu(activeCat, e.target.value);
    });

    // Categories
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.category, document.getElementById('menu-search').value);
        });
    });

    // Duty Toggle
    document.getElementById('duty-toggle').addEventListener('click', toggleDuty);

    // Staff Select Change
    document.getElementById('staff-select').addEventListener('change', (e) => {
        currentStaff = e.target.value;
        updateStatsUI();
    });

    // Send Bill
    document.getElementById('send-bill').addEventListener('click', sendBill);

    // Add Staff
    document.getElementById('add-staff-btn').addEventListener('click', async () => {
        const name = prompt("Enter new staff name:");
        if (name && !staffList.includes(name)) {
            staffList.push(name);
            localStorage.setItem('tequilala_staff', JSON.stringify(staffList));
            loadStaffList();
            
            // Notify Discord
            await sendToDiscord(WEBHOOKS.ON_DUTY, {
                username: "Tequila-la | System",
                embeds: [{
                    title: "👤 New Staff Added",
                    color: 0xccff00,
                    description: `**${name}** has been added to the Tequila-la staff roster.`,
                    footer: { text: "Tequila-la Management" },
                    timestamp: new Date()
                }]
            });
            
            alert(`Staff ${name} added and logged to Discord!`);
        } else if (name) {
            alert("Staff member already exists!");
        }
    });

    // Discount
    document.getElementById('discount-input').addEventListener('input', (e) => {
        discountPercent = Math.min(100, Math.max(0, parseInt(e.target.value) || 0));
        updateCartUI();
    });

    // Custom Item
    document.getElementById('custom-item-btn').addEventListener('click', () => {
        const name = prompt("Enter item name:");
        const price = parseFloat(prompt("Enter item price:"));
        if (name && !isNaN(price)) {
            addToCart({ name, price, id: Date.now() });
        }
    });
}

function addToCart(item) {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    updateCartUI();
}

function updateCartUI() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-dim); margin-top: 20px;">Your cart is empty</p>';
        document.getElementById('subtotal-amount').innerText = '$0';
        document.getElementById('total-amount').innerText = '$0';
        return;
    }

    let subtotal = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>$${item.price} x ${item.qty}</p>
            </div>
            <div class="cart-item-actions">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
        `;
        container.appendChild(div);
    });

    const discountAmount = (subtotal * discountPercent) / 100;
    const total = subtotal - discountAmount;

    document.getElementById('subtotal-amount').innerText = `$${subtotal}`;
    
    const discountRow = document.getElementById('discount-row');
    if (discountPercent > 0) {
        discountRow.style.display = 'flex';
        document.getElementById('discount-percent').innerText = discountPercent;
        document.getElementById('discount-amount').innerText = `-$${discountAmount.toFixed(2)}`;
    } else {
        discountRow.style.display = 'none';
    }

    document.getElementById('total-amount').innerText = `$${total.toFixed(2)}`;
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        updateCartUI();
    }
}

function clearCart() {
    cart = [];
    updateCartUI();
}

function updateStatsUI() {
    if (!currentStaff) return;
    
    if (!staffStats[currentStaff]) {
        staffStats[currentStaff] = { season: 0, week: 0, lifetime: 0 };
    }

    const stats = staffStats[currentStaff];
    document.getElementById('stat-season').innerText = formatTime(stats.season);
    document.getElementById('stat-week').innerText = formatTime(stats.week);
    document.getElementById('stat-lifetime').innerText = formatTime(stats.lifetime);
}

function formatTime(minutes) {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hrs}h ${mins}m`;
}

async function toggleDuty() {
    const select = document.getElementById('staff-select');
    if (!select.value) {
        alert("Please select a staff member first!");
        return;
    }

    currentStaff = select.value;
    isOnDuty = !isOnDuty;

    const btn = document.getElementById('duty-toggle');
    const statusText = document.getElementById('status-text');
    const dot = document.getElementById('status-dot');

    if (isOnDuty) {
        dutyStartTime = new Date();
        btn.innerText = "Go Off Duty";
        btn.classList.add('btn-secondary');
        statusText.innerText = "ON DUTY";
        dot.classList.add('online');
        
        await sendToDiscord(WEBHOOKS.ON_DUTY, {
            username: `Tequila-la | ${currentStaff}`,
            embeds: [{
                title: "🟢 Staff Clock In",
                color: 0x00ff00,
                fields: [
                    { name: "Staff Member", value: currentStaff, inline: true },
                    { name: "Time", value: dutyStartTime.toLocaleTimeString(), inline: true }
                ],
                footer: { text: "Tequila-la POS" },
                timestamp: new Date()
            }]
        });
    } else {
        const endTime = new Date();
        const duration = Math.round((endTime - dutyStartTime) / (1000 * 60)); // minutes
        
        // Update Stats
        if (!staffStats[currentStaff]) {
            staffStats[currentStaff] = { season: 0, week: 0, lifetime: 0 };
        }
        staffStats[currentStaff].season += duration;
        staffStats[currentStaff].week += duration;
        staffStats[currentStaff].lifetime += duration;
        localStorage.setItem('tequilala_stats', JSON.stringify(staffStats));
        updateStatsUI();

        btn.innerText = "Go On Duty";
        btn.classList.remove('btn-secondary');
        statusText.innerText = "OFF DUTY";
        dot.classList.remove('online');

        await sendToDiscord(WEBHOOKS.ON_DUTY, {
            username: `Tequila-la | ${currentStaff}`,
            embeds: [{
                title: "🔴 Staff Clock Out",
                color: 0xff0000,
                fields: [
                    { name: "Staff Member", value: currentStaff, inline: true },
                    { name: "Shift Duration", value: `${duration} minutes`, inline: true },
                    { name: "Season Total", value: formatTime(staffStats[currentStaff].season), inline: true },
                    { name: "Week Total", value: formatTime(staffStats[currentStaff].week), inline: true },
                    { name: "Lifetime Total", value: formatTime(staffStats[currentStaff].lifetime), inline: true }
                ],
                footer: { text: "Tequila-la POS" },
                timestamp: new Date()
            }]
        });
        dutyStartTime = null;
    }
}

async function sendBill() {
    const select = document.getElementById('staff-select');
    if (!select.value) {
        alert("CRITICAL: You MUST select a staff member before generating a receipt!");
        return;
    }

    currentStaff = select.value;

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const discountAmount = (subtotal * discountPercent) / 100;
    const total = subtotal - discountAmount;
    const orderDetails = cart.map(item => `${item.name} x${item.qty} - $${item.price * item.qty}`).join('\n');
    
    let receiptText = `
--------------------------
     TEQUILA-LA BAR
--------------------------
Staff: ${currentStaff || 'Guest'}
Date: ${new Date().toLocaleDateString()}
Time: ${new Date().toLocaleTimeString()}
--------------------------
${orderDetails}
--------------------------
Subtotal: $${subtotal}
`;

    if (discountPercent > 0) {
        receiptText += `Discount (${discountPercent}%): -$${discountAmount.toFixed(2)}\n`;
    }

    receiptText += `--------------------------
TOTAL: $${total.toFixed(2)}
--------------------------
   THANK YOU FOR VISITING!
--------------------------`;

    document.getElementById('receipt-text').innerText = receiptText;
    document.getElementById('receipt-modal').style.display = 'flex';

    await sendToDiscord(WEBHOOKS.BILL, {
        username: `Tequila-la | ${currentStaff || 'Cashier'}`,
        embeds: [{
            title: "📜 New Bill Generated",
            color: 0xffff00,
            fields: [
                { name: "Staff", value: currentStaff || 'Guest', inline: true },
                { name: "Subtotal", value: `$${subtotal}`, inline: true },
                { name: "Discount", value: `${discountPercent}% (-$${discountAmount.toFixed(2)})`, inline: true },
                { name: "Total Amount", value: `$${total.toFixed(2)}`, inline: true },
                { name: "Items", value: `\`\`\`\n${orderDetails}\n\`\`\`` }
            ],
            footer: { text: "Tequila-la Billing" },
            timestamp: new Date()
        }]
    });
}

function closeReceipt() {
    document.getElementById('receipt-modal').style.display = 'none';
    clearCart();
}

async function sendToDiscord(url, data) {
    try {
        await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
    } catch (err) {
        console.error("Failed to send to Discord:", err);
    }
}
