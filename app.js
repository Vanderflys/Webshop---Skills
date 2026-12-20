// Hash navigation keeps all pages accessible from a local index.html file.
const main = document.querySelector("main");
const shippingCents = 495;
const formatPrice = (n) => "€ " + (n / 100).toFixed(2).replace(".", ",");
const image = (file) => "assets/" + file + ".svg";
const art =
    '<div class="art">' +
    [1, 0, 2].map((n) => '<img alt="" src="' + image("b" + n) + '">').join("") +
    "</div>";
const link = '<a class="btn" href="#assortiment">Bekijk assortiment</a>';
const pageLayout = (html) => '<div class="page">' + html + "</div>";

function renderHome() {
    main.innerHTML = /* HTML */ `<section class="hero">
            <div class="copy">
                <div class="gold">EEN NIEUW RITUEEL VOOR JE HAAR</div>
                <h1>Verzorg je haar.<br />Vertrouw op jezelf.</h1>
                <p class="wide">Ontdek verzorgingsproducten voor haar en hoofdhuid.</p>
                <p class="small">Verzorging voor haar en hoofdhuid.</p>
                ${link}
            </div>
            ${art}
        </section>
        <section class="skills-catalog" id="assortiment">
            <div class="skills-inner">
                <div class="skills-top">
                    <div>
                        <h2>Onze producten</h2>
                        <p>Vind de verzorging die past bij jouw routine.</p>
                    </div>
                    <label class="skills-search"
                        ><svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#A7864B"
                            stroke-width="1.7"
                        >
                            <circle cx="10" cy="10" r="6" />
                            <path d="m15 15 6 6" />
                        </svg>
                        <input
                            type="search"
                            aria-label="Zoek producten"
                            placeholder="Zoek producten..."
                    /></label>
                </div>
                <div class="skills-count" aria-live="polite"></div>
                <div class="skills-grid"></div>
            </div>
        </section>
        <div class="benefits">
            <span>Zorgvuldig gekozen</span><span>Heldere productinformatie</span
            ><span>Persoonlijke verzorging</span>
        </div>`;
    const input = main.querySelector("input");
    function filterProducts() {
        const list = products.filter((p) =>
            p.name.toLowerCase().includes(input.value.toLowerCase().trim()),
        );
        main.querySelector(".skills-count").textContent =
            String(list.length).padStart(2, "0") + " PRODUCTEN";
        main.querySelector(".skills-grid").innerHTML =
            list
                .map(
                    (p) =>
                        /* HTML */ `<a href="#${p.id}" aria-label="Bekijk ${p.name}">
                            <img
                                class="desktop-card"
                                src="${image(p.id + "-desktop")}"
                                alt="${p.name}" />
                            <img
                                class="mobile-card"
                                src="${image(p.id + "-mobile")}"
                                alt="${p.name}"
                        /></a>`,
                )
                .join("") || "<p>Geen producten gevonden.</p>";
    }
    input.addEventListener("input", filterProducts);
    filterProducts();
}

function quantitySelector(n, name) {
    return /* HTML */ `<div class="step">
        <button data-delta="-1" aria-label="Minder ${name}">−</button><span>${n}</span
        ><button data-delta="1" aria-label="Meer ${name}">+</button>
    </div>`;
}

function renderProduct(p) {
    main.innerHTML = pageLayout(
        /* HTML */ `<a href="#assortiment" class="back">‹ Terug naar assortiment</a>
            <div class="detail">
                <img src="${image(p.id)}" alt="${p.name}" />
                <article>
                    <div class="gold">HAAR &amp; HOOFDHUID</div>
                    <h1>${p.name}</h1>
                    <p>${p.desc}</p>
                    <b class="price">${formatPrice(p.price)}</b>
                    <p>${p.size} • Verzorging</p>
                    <label>Aantal</label>
                    <div class="row">
                        ${quantitySelector(1, p.name)}<button id="add" aria-live="polite">
                            In winkelwagen
                        </button>
                    </div>
                    <a class="cart-link" href="#cart" hidden>Bekijk winkelwagen →</a>
                    <h3>Productinformatie</h3>
                    <p>Bekijk de ingrediënten en het etiket vóór gebruik.</p>
                    <h3>Gebruik</h3>
                    <p>Volg de gebruiksaanwijzing op de verpakking.</p>
                </article>
            </div>
            <div class="note wide">
                Een bewuste verzorgingsroutine
                <p>Kies producten die bij jouw persoonlijke behoeften passen.</p>
            </div>`,
    );
    let quantity = 1,
        timer;
    const display = main.querySelector(".step span"),
        add = main.querySelector("#add");
    main.querySelectorAll("[data-delta]").forEach(
        (b) =>
            (b.onclick = () => {
                quantity = Math.max(1, quantity + Number(b.dataset.delta));
                display.textContent = quantity;
            }),
    );
    add.onclick = () => {
        changeQuantity(p.id, quantity);
        display.textContent = quantity = 1;
        add.textContent = "Toegevoegd!";
        main.querySelector(".cart-link").hidden = false;
        clearTimeout(timer);
        timer = setTimeout(() => (add.textContent = "In winkelwagen"), 1600);
    };
}

function renderCart() {
    const list = products.filter((p) => cart[p.id]);
    const total = list.reduce((sum, p) => sum + cart[p.id] * p.price, 0);
    const n = updateCartBadge();
    main.innerHTML = pageLayout(
        /* HTML */ `<h1>Jouw winkelwagen</h1>
            <p>
                ${n
                    ? n + (n === 1 ? " product" : " producten") + " in je winkelwagen"
                    : "Je winkelwagen is leeg."}
            </p>
            ${n
                ? /* HTML */ `<div class="cart">
                      <div>
                          <div class="item head">
                              <b class="product-heading">Product</b><span></span
                              ><span class="quantity-heading">Aantal</span><b>Totaal</b>
                          </div>
                          ${list
                              .map(
                                  (p) =>
                                      /* HTML */ `<div class="item" data-id="${p.id}">
                                          <img src="${image(p.id)}" alt="" />
                                          <div>
                                              <a href="#${p.id}"><h3>${p.name}</h3></a
                                              ><small>${formatPrice(p.price)}</small>
                                              <button class="remove" data-delta="-${cart[p.id]}">
                                                  Verwijderen
                                              </button>
                                          </div>
                                          ${quantitySelector(cart[p.id], p.name)}<b
                                              >${formatPrice(cart[p.id] * p.price)}</b
                                          >
                                      </div>`,
                              )
                              .join("")}
                      </div>
                      <aside class="summary">
                          <h2>Besteloverzicht</h2>
                          <p>Subtotaal <span>${formatPrice(total)}</span></p>
                          <p>Verzendkosten <span>${formatPrice(shippingCents)}</span></p>
                          <hr />
                          <p><b>Totaal</b><b>${formatPrice(total + shippingCents)}</b></p>
                          <button id="checkout">Verder naar bestellen</button
                          ><small>Inclusief btw</small>
                          <p hidden id="demo">
                              Dit is een prototype. Online bestellen is nog niet beschikbaar.
                          </p>
                      </aside>
                  </div>`
                : ""}
            <a class="back" href="#assortiment">← Verder winkelen</a>`,
    );
    main.querySelectorAll("[data-delta]").forEach(
        (b) =>
            (b.onclick = () => {
                changeQuantity(b.closest(".item").dataset.id, Number(b.dataset.delta));
                renderCart();
            }),
    );
    if (n)
        main.querySelector("#checkout").onclick = () =>
            (main.querySelector("#demo").hidden = false);
}

function render() {
    const route = location.hash.slice(1) || "home";
    const p = products.find((item) => item.id === route);
    document.title =
        (p?.name ||
            { cart: "Jouw winkelwagen", login: "Account", about: "Over ons" }[route] ||
            "Home") + " | Skills Webshop";
    updateCartBadge();
    if (p) renderProduct(p);
    else if (route === "cart") renderCart();
    else if (route === "about")
        main.innerHTML =
            /* HTML */ `<section class="hero"><div class="copy"><b class="gold">OVER ONS</b><h1>Verzorging met aandacht.</h1><p>Voor iedereen die bewust met haarverzorging omgaat.</p></div>${art}</section>` +
            pageLayout(
                /* HTML */ `<h2>Ons verhaal</h2>
                    <p>
                        Haarverlies kan invloed hebben op hoe je je voelt. Daarom willen wij het
                        vinden van passende verzorgingsproducten eenvoudiger maken.
                    </p>
                    <div class="cols">
                        <div>
                            <h2>Onze missie</h2>
                            <p>
                                Haarverzorging toegankelijk maken met duidelijke productinformatie.
                            </p>
                        </div>
                        <div>
                            <h2>Onze visie</h2>
                            <p>
                                Een overzichtelijke webshop waar persoonlijke verzorging centraal
                                staat.
                            </p>
                        </div>
                    </div>
                    <h2>Onze kernwaarden</h2>
                    <p class="note">Kwaliteit　 •　 Transparantie　 •　 Betrouwbaarheid</p>
                    ${link}`,
            );
    else if (route === "login")
        main.innerHTML = pageLayout(
            /* HTML */ `<div class="login">
                ${art}
                <div>
                    Home / Account
                    <h1>Welkom terug</h1>
                    <p>Log in op je Skills-account.</p>
                    <label>E-mailadres</label
                    ><input disabled placeholder="naam@voorbeeld.nl" /><label>Wachtwoord</label
                    ><input disabled type="password" placeholder="Voer je wachtwoord in" /><button
                        disabled
                    >
                        Inloggen
                    </button>
                    <p>Accounts zijn nog niet beschikbaar in dit prototype.</p>
                </div>
            </div>`,
        );
    else if (route === "privacy" || route === "contact")
        main.innerHTML = pageLayout(
            route === "privacy"
                ? "<h1>Privacy</h1><p>Deze demo bewaart je winkelwagen lokaal in je browser.</p>"
                : "<h1>Contact</h1><p>Contactgegevens zijn nog niet beschikbaar.</p>",
        );
    else renderHome();
    if (route === "assortiment") document.querySelector("#assortiment").scrollIntoView();
    else window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
window.addEventListener("storage", () => {
    loadCart();
    updateCartBadge();
    if (location.hash === "#cart") renderCart();
});
loadCart();
render();
