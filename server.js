const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mock Database
let userData = {
    username: "Player1",
    tokens: 500,
    inventory: ["Default Ragelet"]
};

// Available items in the "Chaos Pack"
const CHAOS_PACK = [
    { name: "Inferno Droplet", rarity: "Common", chance: 0.50 },
    { name: "Static Spark", rarity: "Uncommon", chance: 0.35 },
    { name: "Void Prism", rarity: "Rare", chance: 0.12 },
    { name: "Rage Monarch", rarity: "Mystical", chance: 0.03 }
];

// Get user profile
app.get('/api/user', (req, res) => {
    res.json(userData);
});

// Open a market pack (Costs 25 tokens)
app.post('/api/market/open', (req, res) => {
    if (userData.tokens < 25) {
        return res.status(400).json({ error: "Insufficient tokens!" });
    }

    userData.tokens -= 25;
    
    // Random selection logic based on probability weights
    const roll = Math.random();
    let cumulativeChance = 0;
    let selectedItem = CHAOS_PACK[0];

    for (const item of CHAOS_PACK) {
        cumulativeChance += item.chance;
        if (roll <= cumulativeChance) {
            selectedItem = item;
            break;
        }
    }

    userData.inventory.push(selectedItem.name);
    res.json({ drop: selectedItem, updatedTokens: userData.tokens });
});

// Click to earn tokens (Simulating game rewards)
app.post('/api/game/click', (req, res) => {
    userData.tokens += 5;
    res.json({ tokens: userData.tokens });
});

app.listen(PORT, () => {
    console.log(`Ragelet server running on http://localhost:${PORT}`);
});
