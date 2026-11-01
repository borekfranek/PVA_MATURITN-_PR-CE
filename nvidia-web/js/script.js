// =========================================================
// VIDÍŠ VÍC – JavaScript
// 1) mobilní menu  2) záložky technologií
// 3) poradce výběru RTX třídy (hlavní funkční prvek)
// 4) ověření e-mailu v newsletteru
// =========================================================

// ---------- 1) Mobilní menu ----------
var menuButton = document.querySelector(".menu-toggle");
var navigation = document.querySelector(".navbar");

// Pomocná funkce: otevře nebo zavře menu a upraví atributy pro čtečky
function setMenu(open) {
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    menuButton.setAttribute("aria-label", open ? "Zavřít navigaci" : "Otevřít navigaci");
    navigation.classList.toggle("is-open", open);
}

menuButton.addEventListener("click", function () {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

// Po kliknutí na odkaz se menu zavře
var navigationLinks = navigation.querySelectorAll("a");
for (var i = 0; i < navigationLinks.length; i++) {
    navigationLinks[i].addEventListener("click", function () {
        setMenu(false);
    });
}

// Klávesou Escape lze menu také zavřít
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        setMenu(false);
    }
});


// ---------- 2) Záložky technologií ----------
var tabs = document.querySelectorAll(".tab");
var panels = document.querySelectorAll(".tab-panel");

// Zobrazí panel, který patří k vybrané záložce, ostatní schová
function showTab(selectedTab) {
    for (var t = 0; t < tabs.length; t++) {
        var isSelected = tabs[t] === selectedTab;
        tabs[t].classList.toggle("is-active", isSelected);
        tabs[t].setAttribute("aria-selected", isSelected ? "true" : "false");
        tabs[t].setAttribute("tabindex", isSelected ? "0" : "-1");
    }
    for (var p = 0; p < panels.length; p++) {
        panels[p].hidden = panels[p].id !== selectedTab.getAttribute("aria-controls");
    }
}

for (var k = 0; k < tabs.length; k++) {
    tabs[k].addEventListener("click", function (event) {
        showTab(event.currentTarget);
    });

    // Šipky vlevo/vpravo přepínají záložky z klávesnice
    tabs[k].addEventListener("keydown", function (event) {
        var index = Array.prototype.indexOf.call(tabs, event.currentTarget);
        var next = null;
        if (event.key === "ArrowRight") { next = tabs[(index + 1) % tabs.length]; }
        if (event.key === "ArrowLeft") { next = tabs[(index - 1 + tabs.length) % tabs.length]; }
        if (next) {
            showTab(next);
            next.focus();
        }
    });
}


// ---------- 3) Poradce: doporučení třídy karty ----------
var advisorForm = document.getElementById("advisor-form");
var advisorResult = document.getElementById("advisor-result");

// Čtyři třídy karet (generické označení, bez konkrétních cen a modelů)
var classes = [
    { name: "Základní třída", mark: "xx60", text: "Pohodlné hraní ve Full HD a první kroky s DLSS." },
    { name: "Střední třída", mark: "xx70", text: "Vyvážený výkon pro Full HD s vysokými detaily i 1440p." },
    { name: "Vyšší třída", mark: "xx80", text: "Plynulé 1440p i 4K s Ray Tracingem." },
    { name: "Špičková třída", mark: "xx90", text: "Maximum detailů v 4K bez kompromisů." }
];

advisorForm.addEventListener("submit", function (event) {
    // Zabráníme odeslání formuláře (stránka se nemá načíst znovu)
    event.preventDefault();

    var resolution = document.getElementById("resolution").value;
    var style = document.getElementById("style").value;

    // Kontrola, že uživatel vybral obě možnosti
    if (resolution === "" || style === "") {
        advisorResult.innerHTML = '<p class="result-error">Vyber prosím rozlišení i styl hraní.</p>';
        return;
    }

    // Body: rozlišení (0–2) + styl hraní (0–2) = 0–4
    var score = Number(resolution) + Number(style);

    // Třída karty: 0–1 body = základní, 2 = střední, 3 = vyšší, 4 = špička
    var level = score <= 1 ? 0 : score - 1;
    var chosen = classes[level];

    // Doporučené technologie podle odpovědí
    var tips = [];
    if (Number(resolution) >= 1) { tips.push("Zapni DLSS – zvýší počet snímků v ostrém obraze."); }
    if (style === "0") { tips.push("Zapni NVIDIA Reflex – sníží zpoždění mezi klikem a akcí."); }
    if (style === "2") { tips.push("Využij Ray Tracing pro realistické světlo a odrazy."); }
    if (tips.length === 0) { tips.push("Pro tvé nároky stačí základní nastavení, technologie můžeš zkusit později."); }

    var list = "";
    for (var n = 0; n < tips.length; n++) {
        list += "<li>" + tips[n] + "</li>";
    }

    advisorResult.innerHTML =
        '<div><p class="result-label">DOPORUČENÍ</p>' +
        "<h3>" + chosen.name + " (" + chosen.mark + ")</h3>" +
        "<p>" + chosen.text + "</p><ul>" + list + "</ul></div>";
});


// ---------- 4) Newsletter: ověření e-mailu ----------
var newsletterForm = document.getElementById("newsletter-form");
var emailInput = document.getElementById("email");
var message = document.getElementById("newsletter-message");

newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = emailInput.value.trim();
    // Jednoduchá kontrola tvaru: text@text.text
    var looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (looksValid) {
        message.textContent = "Děkujeme! Ukázkové přihlášení proběhlo.";
        message.className = "form-message is-ok";
        newsletterForm.reset();
    } else {
        message.textContent = "Zadej prosím platný e-mail, např. jmeno@example.cz.";
        message.className = "form-message is-error";
        emailInput.focus();
    }
});
