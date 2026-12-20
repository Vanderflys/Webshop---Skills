// Quantities are keyed by product ID. Stored keys retain the original leading slash.
const storageKey = "skills-cart";
const cart = {};

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
        for (const { id } of products) {
            const q = saved["/" + id];
            cart[id] = Number.isSafeInteger(q) && q > 0 ? q : 0;
        }
    } catch {
        // Keep the in-memory cart available when browser storage is blocked.
    }
}

function updateCartBadge() {
    const n = Object.values(cart).reduce((a, b) => a + b, 0);
    document.querySelector("#badge").textContent = n || "";
    return n;
}

function changeQuantity(id, delta) {
    cart[id] = Math.max(0, (cart[id] || 0) + delta);
    try {
        localStorage.setItem(
            storageKey,
            JSON.stringify(
                Object.fromEntries(
                    Object.entries(cart)
                        .filter(([, n]) => n)
                        .map(([k, n]) => ["/" + k, n]),
                ),
            ),
        );
    } catch {
        // Keep the in-memory cart available when browser storage is blocked.
    }
    updateCartBadge();
}
