document.addEventListener("DOMContentLoaded", () => {
    const usernameEl = document.getElementById("username");
    const tokenCountEl = document.getElementById("token-count");
    const inventoryGrid = document.getElementById("inventory-grid");
    const clickerBtn = document.getElementById("clicker-btn");
    const openPackBtn = document.getElementById("open-pack-btn");
    const dropDisplay = document.getElementById("drop-display");

    // Fetch and render data from backend
    async function updateUI() {
        const res = await fetch('/api/user');
        const data = await res.json();
        
        usernameEl.textContent = data.username;
        tokenCountEl.textContent = data.tokens;
        
        // Render inventory cards
        inventoryGrid.innerHTML = "";
        data.inventory.forEach(item => {
            const card = document.createElement("div");
            card.className = "item-badge";
            card.textContent = item;
            inventoryGrid.appendChild(card);
        });
    }

    // Handle token farming click
    clickerBtn.addEventListener("click", async () => {
        const res = await fetch('/api/game/click', { method: 'POST' });
        const data = await res.json();
        tokenCountEl.textContent = data.tokens;
    });

    // Handle pack opening mechanics
    openPackBtn.addEventListener("click", async () => {
        const res = await fetch('/api/market/open', { method: 'POST' });
        const data = await res.json();

        if (data.error) {
            alert(data.error);
            return;
        }

        dropDisplay.innerHTML = `🎉 Unlocked: <strong>${data.drop.name}</strong> (${data.drop.rarity})`;
        updateUI();
    });

    // Initial load
    updateUI();
});
