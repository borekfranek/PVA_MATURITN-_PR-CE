// =========================================================
// NVIDIA GeForce RTX – JavaScript (js/script.js), verze 5.4
// ---------------------------------------------------------
// Jak se soubor čte: každá část má vlastní nadpis a dělá
// jednu věc. Části jsou na sobě nezávislé:
//   1) mobilní menu
//   2) záložky technologií            (stránka technologie.html)
//   3) poradce výběru RTX třídy       (stránka poradce.html) – hlavní funkční prvek
//   4) ověření e-mailu v newsletteru  (stránka podpora.html)
//   5) posuvník PŘED / PO             (stránka technologie.html)
//   6) animace při posunu stránky     (všechny stránky)
//   7) plynulé rozbalení otázek FAQ   (stránka podpora.html)
//   8) rozbalení detailu herní scény  (stránka hry.html)
//   9) graf herního výkonu a DLSS 4   (stránka poradce.html)
//  10) odpočítání čísel v banneru    (stránka index.html)
//  11) paralaxa banneru              (stránka index.html)
//  12) žebříček tříd v banneru DO    (stránka poradce.html)
//  13) dynamika webu: posun, vlnky   (všechny stránky)
//
// Web má od verze 5.0 pět samostatných stránek, ale jeden
// společný skript. Každá část proto nejdřív zkontroluje, jestli
// její prvek na aktuální stránce existuje (if (prvek) {...}).
// Když ne, část se jednoduše přeskočí a nevznikne chyba.
//
// Jak je skript propojen s HTML a CSS:
//   - HTML ho načte na konci <body> značkou
//     <script src="js/script.js"></script>
//     (až když už všechny prvky stránky existují)
//   - JavaScript najde prvek v HTML (přes třídu nebo id),
//     něco na něm změní (třídu, atribut nebo text)
//   - CSS pak podle změněné třídy změní vzhled
//     (např. třída "is-open" zobrazí menu)
// =========================================================


// ---------------------------------------------------------
// 1) MOBILNÍ MENU
// Na malém displeji je navigace skrytá. Tlačítko "hamburger"
// ji otevře a zavře přepínáním třídy "is-open" (viz style.css).
// ---------------------------------------------------------

// Najdeme v HTML tlačítko menu (třída .menu-toggle) a navigaci (třída .navbar).
// document.querySelector vrátí první prvek, který odpovídá CSS selektoru.
var menuButton = document.querySelector(".menu-toggle");
var navigation = document.querySelector(".navbar");

// Pomocná funkce: otevře (open = true) nebo zavře (open = false) menu.
// Je napsaná jednou a používá se na třech místech níže,
// takže se kód neopakuje.
function setMenu(open) {
    // aria-expanded říká čtečkám obrazovky, jestli je menu rozbalené
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    // aria-label je popisek tlačítka pro čtečky obrazovky
    menuButton.setAttribute("aria-label", open ? "Zavřít navigaci" : "Otevřít navigaci");
    // classList.toggle(třída, true/false) třídu přidá nebo odebere
    navigation.classList.toggle("is-open", open);
}

// Po kliknutí na tlačítko se menu přepne.
// Zjistíme, jestli je menu právě otevřené, a nastavíme opak.
menuButton.addEventListener("click", function () {
    var isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);   // !isOpen = opak (otevřené -> zavřít, zavřené -> otevřít)
});

// Proměnná reduceMotion je true, když si uživatel v systému vypnul animace.
// Animace v částech 6–8 se pak přeskočí (přístupnost).
var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Po kliknutí na kterýkoli odkaz v menu se menu zavře.
// querySelectorAll vrátí všechny odkazy, proto je procházíme cyklem for.
var navigationLinks = navigation.querySelectorAll("a");
for (var i = 0; i < navigationLinks.length; i++) {
    navigationLinks[i].addEventListener("click", function () {
        setMenu(false);
    });
}

// Klávesou Escape lze menu také zavřít (dobré pro ovládání klávesnicí).
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        setMenu(false);
    }
});


// ---------------------------------------------------------
// 2) ZÁLOŽKY TECHNOLOGIÍ (Ray Tracing / DLSS / Reflex)
// Kliknutím na záložku se zobrazí její panel a ostatní se schovají.
// V HTML je u záložky atribut aria-controls="id-panelu",
// podle kterého skript pozná, který panel k záložce patří.
// Nově zobrazený panel dostane v CSS krátkou animaci (vyjede zespodu).
// ---------------------------------------------------------

if (document.querySelector(".tab")) {
    var tabs = document.querySelectorAll(".tab");          // všechna tlačítka záložek
    var panels = document.querySelectorAll(".tab-panel");  // všechny panely s obsahem

    // Zobrazí panel vybrané záložky, ostatní schová.
    // selectedTab = tlačítko, na které se kliklo.
    function showTab(selectedTab) {

        // a) Projdeme všechny záložky a jen vybrané dáme "aktivní" vzhled.
        for (var t = 0; t < tabs.length; t++) {
            var isSelected = tabs[t] === selectedTab;                       // true jen u vybrané
            tabs[t].classList.toggle("is-active", isSelected);              // zelené zvýraznění (CSS)
            tabs[t].setAttribute("aria-selected", isSelected ? "true" : "false");
            // tabindex 0 = dá se na ni dostat klávesou Tab, -1 = ne (šipkami se přepíná)
            tabs[t].setAttribute("tabindex", isSelected ? "0" : "-1");
        }

        // b) Projdeme všechny panely. Panel se skryje atributem "hidden",
        //    pokud jeho id není stejné jako aria-controls vybrané záložky.
        for (var p = 0; p < panels.length; p++) {
            panels[p].hidden = panels[p].id !== selectedTab.getAttribute("aria-controls");
        }
    }

    // Ke každé záložce připojíme ovládání myší a klávesnicí.
    for (var k = 0; k < tabs.length; k++) {

        // Kliknutí myší: event.currentTarget je záložka, na kterou se kliklo.
        tabs[k].addEventListener("click", function (event) {
            showTab(event.currentTarget);
        });

        // Šipky vlevo/vpravo přepínají záložky z klávesnice.
        tabs[k].addEventListener("keydown", function (event) {
            // pořadí aktuální záložky v seznamu (0, 1, 2)
            var index = Array.prototype.indexOf.call(tabs, event.currentTarget);
            var next = null;

            // % tabs.length zajistí "zacyklení": za poslední záložkou následuje první
            if (event.key === "ArrowRight") { next = tabs[(index + 1) % tabs.length]; }
            if (event.key === "ArrowLeft")  { next = tabs[(index - 1 + tabs.length) % tabs.length]; }

            if (next) {
                showTab(next);   // zobrazíme nový panel
                next.focus();    // a přesuneme na něj zaměření klávesnice
            }
        });
    }
}


// ---------------------------------------------------------
// 3) PORADCE: DOPORUČENÍ TŘÍDY KARTY  (HLAVNÍ FUNKČNÍ PRVEK)
//
// K ČEMU SLOUŽÍ:   návštěvník ve fázi DO (model STDC) dostane
//                  konkrétní doporučení a může udělat další krok.
// JAK FUNGUJE:     uživatel vybere rozlišení a styl hraní,
//                  skript sečte body a podle součtu vybere třídu.
// KDE JE:          tento soubor (js/script.js)
// JAK JE PROPOJEN: s HTML přes id prvků:
//                    #advisor-form   formulář
//                    #resolution     výběr rozlišení
//                    #style          výběr stylu hraní
//                    #advisor-result místo, kam se zapíše výsledek
// ---------------------------------------------------------

if (document.getElementById("advisor-form")) {
    // Najdeme formulář a prvek pro výsledek podle id.
    var advisorForm = document.getElementById("advisor-form");
    var advisorResult = document.getElementById("advisor-result");

    // Čtyři třídy karet jako pole objektů. Každý objekt má název, označení, popis
    // a cílový profil (rozlišení a orientační počet snímků za sekundu).
    // models = aktuální modely řady RTX 50 v dané třídě, shop = odkaz do e-shopu.
    // Pole se indexuje od nuly: classes[0] je základní, classes[3] špičková.
    // Používáme obecné označení (xx60 ...), ne konkrétní modely,
    // protože se nabídka karet stále mění.
    var classes = [
        { name: "Základní třída", mark: "xx60", models: "RTX 5060 / 5060 Ti", text: "Pohodlné hraní ve Full HD a první kroky s DLSS a Reflexem.", profile: "1080P // 60+ FPS", shop: "https://www.datart.cz/graficke-karty-nvidia-geforce-rtx-5060" },
        { name: "Střední třída",  mark: "xx70", models: "RTX 5070 / 5070 Ti", text: "Zlatý střed pro 1440p, vysoké detaily a Ray Tracing.",        profile: "1440P // 90+ FPS", shop: "https://www.alza.cz/18914813.htm" },
        { name: "Vyšší třída",    mark: "xx80", models: "RTX 5080",           text: "Plynulé QHD ultra i 4K s plným Ray Tracingem.",             profile: "4K // 60+ FPS", shop: "https://www.alza.cz/18914815.htm" },
        { name: "Špičková třída", mark: "xx90", models: "RTX 5090",           text: "Maximum detailů v 4K bez kompromisů, 3D grafika i AI.",       profile: "4K MAX // 120+ FPS", shop: "https://www.datart.cz/graficke-karty-nvidia-geforce-rtx-rady-50" }
    ];

    // Událost "submit" nastane, když uživatel klikne na tlačítko formuláře.
    advisorForm.addEventListener("submit", function (event) {

        // Formulář by normálně načetl stránku znovu. preventDefault() to zakáže,
        // takže výsledek zobrazíme jen pomocí JavaScriptu.
        event.preventDefault();

        // Přečteme hodnoty vybrané uživatelem.
        // Hodnoty z <select> jsou vždy text ("0", "1", "2"), nebo "" když nic nevybral.
        var resolution = document.getElementById("resolution").value;
        var style = document.getElementById("style").value;

        // KONTROLA VSTUPU: pokud uživatel nevybral obě možnosti, vypíšeme chybu
        // a funkci ukončíme (return), aby se dál nepočítalo.
        if (resolution === "" || style === "") {
            advisorResult.innerHTML = '<p class="label">VÝSLEDEK PORADCE</p><p class="result-error">Vyber prosím rozlišení i styl hraní.</p>';
            return;
        }

        // VÝPOČET: body za rozlišení (0 = Full HD, 1 = QHD, 2 = 4K)
        //        + body za styl hraní (0 = soutěžní, 1 = příběhové, 2 = maximum detailů)
        // Number() převede text "2" na číslo 2, aby šlo sčítat. Součet je 0 až 4.
        var score = Number(resolution) + Number(style);

        // VÝBĚR TŘÍDY (index v poli classes):
        //   součet 0 nebo 1 -> index 0 (základní)
        //   součet 2        -> index 1 (střední)
        //   součet 3        -> index 2 (vyšší)
        //   součet 4        -> index 3 (špičková)
        // Zápis "podmínka ? a : b" znamená: když je podmínka pravdivá, vyber a, jinak b.
        var level = score <= 1 ? 0 : score - 1;
        var chosen = classes[level];

        // DOPORUČENÉ TECHNOLOGIE: do pole tips přidáváme věty podle odpovědí.
        var tips = [];
        if (Number(resolution) >= 1) { tips.push("Zapni DLSS – zvýší počet snímků v ostrém obraze."); }
        if (style === "0")           { tips.push("Zapni NVIDIA Reflex – sníží zpoždění mezi klikem a akcí."); }
        if (style === "2")           { tips.push("Využij Ray Tracing pro realistické světlo a odrazy."); }
        // Pokud nic z výše uvedeného neplatí, zobrazíme aspoň obecnou radu.
        if (tips.length === 0) { tips.push("Pro tvé nároky stačí základní nastavení, technologie můžeš zkusit později."); }

        // Z pole tipů poskládáme HTML seznam <li>...</li>.
        var list = "";
        for (var n = 0; n < tips.length; n++) {
            list += "<li>" + tips[n] + "</li>";
        }

        // VÝSTUP: složíme HTML výsledku a vložíme ho do prvku #advisor-result.
        // Vzhled řeší CSS (třídy result-title, result-tips atd.). Prvek má aria-live,
        // takže změnu ohlásí i čtečka obrazovky.
        // Třída is-new spustí v CSS animaci objevení výsledku. Nejdřív ji odebereme
        // a vynutíme přepočet (offsetWidth), aby se animace spustila i opakovaně.
        advisorResult.classList.remove("is-new");
        void advisorResult.offsetWidth;
        advisorResult.classList.add("is-new");

        advisorResult.innerHTML =
            '<p class="label">VÝSLEDEK PORADCE</p>' +
            '<p class="result-title">Doporučená třída: <b>RTX ' + chosen.mark + "</b></p>" +
            '<div class="score"><span class="label">VÝPOČET BODŮ</span><span class="score-calc">rozlišení <b>' + resolution + '</b> + styl <b>' + style + '</b> = <b>' + score + ' b.</b> → RTX ' + chosen.mark + '</span>' +
            '<span class="score-bar">' + [1, 2, 3, 4].map(function (n) { return '<i class="' + (n <= score ? "on" : "") + '" style="animation-delay:' + (n * 0.1) + 's"></i>'; }).join("") + '</span></div>' +
            '<p class="result-text">' + chosen.name + ". " + chosen.text + "</p>" +
            '<ul class="result-tips">' + list + "</ul>" +
            '<p class="result-profile"><span class="label">CÍLOVÝ PROFIL</span><strong>' + chosen.profile + "</strong></p>" +
            '<p class="result-models">Aktuální modely: <b>' + chosen.models + '</b> – <a href="' + chosen.shop + '" target="_blank" rel="noopener noreferrer">najít v e-shopu ↗</a></p>';

        // ZVÝRAZNĚNÍ V KATALOGU: každá karta třídy má v HTML atribut data-level (0 až 3).
        // Karta se stejným číslem jako vypočtený level dostane třídu is-recommended,
        // celý katalog třídu has-result (CSS ostatní karty ztlumí).
        var catalog = document.querySelector(".catalog");
        var classCards = document.querySelectorAll(".class-card");
        catalog.classList.add("has-result");
        for (var c = 0; c < classCards.length; c++) {
            var isMatch = Number(classCards[c].getAttribute("data-level")) === level;
            classCards[c].classList.toggle("is-recommended", isMatch);
        }
    });
}


// ---------------------------------------------------------
// 4) NEWSLETTER: OVĚŘENÍ E-MAILU
// Kontroluje jen tvar e-mailu. Nic se nikam neodesílá (je to ukázka).
// ---------------------------------------------------------

if (document.getElementById("newsletter-form")) {
    var newsletterForm = document.getElementById("newsletter-form");
    var emailInput = document.getElementById("email");
    var message = document.getElementById("newsletter-message");

    newsletterForm.addEventListener("submit", function (event) {
        event.preventDefault();   // stránka se nemá načíst znovu

        // trim() odstraní mezery na začátku a na konci
        var email = emailInput.value.trim();

        // Regulární výraz = vzor pro kontrolu textu. Tento vzor znamená:
        //   něco, @, něco, tečka, něco   (bez mezer)
        // test() vrátí true, pokud text vzoru odpovídá.
        var looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (looksValid) {
            // Úspěch: zelená zpráva a vyprázdnění formuláře
            message.textContent = "Děkujeme! Ukázkové přihlášení proběhlo.";
            message.className = "form-message is-ok";      // třída určuje barvu (CSS)
            newsletterForm.reset();
        } else {
            // Chyba: červená zpráva a vrácení kurzoru do pole
            message.textContent = "Zadej prosím platný e-mail, např. jmeno@example.cz.";
            message.className = "form-message is-error";
            emailInput.focus();
        }
    });
}


// ---------------------------------------------------------
// 5) POSUVNÍK PŘED / PO (Ray Tracing)
// Nad sebou leží dva obrázky stejné ulice. Horní (bez RT) se
// ořezává podle hodnoty posuvníku <input type="range"> (0–100).
// Skript jen přepíše CSS proměnnou --pos, zbytek řeší CSS
// (clip-path u horního obrázku a pozice zelené čáry).
// ---------------------------------------------------------

if (document.getElementById("compare")) {
    var compare = document.getElementById("compare");
    var compareRange = document.getElementById("compare-range");
    var compareReadout = document.getElementById("compare-readout");   // štítek "POSUN: 50 %"

    // Událost "input" nastává při každém pohybu jezdce (myší, prstem i šipkami).
    compareRange.addEventListener("input", function () {
        // style.setProperty nastaví CSS proměnnou přímo na prvku
        compare.style.setProperty("--pos", compareRange.value + "%");
        // a do záhlaví panelu vypíšeme aktuální hodnotu
        compareReadout.textContent = "POSUN: " + compareRange.value + " %";
    });
}


// ---------------------------------------------------------
// 6) ANIMACE PŘI POSUNU STRÁNKY (odhalování obsahu)
// Prvky s třídou "reveal" jsou na začátku průhledné a posunuté
// o pár pixelů dolů (viz style.css). IntersectionObserver hlídá,
// kdy se prvek objeví na obrazovce, a přidá mu třídu "is-visible".
// CSS pak prvek plynule zobrazí. Každý prvek se zobrazí jen jednou.
// ---------------------------------------------------------

var revealItems = document.querySelectorAll(".reveal");

if (reduceMotion || !("IntersectionObserver" in window)) {
    // Bez animací (nebo ve starém prohlížeči) zobrazíme vše hned.
    for (var r = 0; r < revealItems.length; r++) {
        revealItems[r].classList.add("is-visible");
    }
} else {
    var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);   // už ho dál nesledujeme
            }
        });
    }, { threshold: 0.12 });   // stačí, aby bylo vidět 12 % prvku

    for (var q = 0; q < revealItems.length; q++) {
        revealObserver.observe(revealItems[q]);
    }
}


// ---------------------------------------------------------
// 7) PLYNULÉ ROZBALENÍ OTÁZEK FAQ
// Prvek <details> se v HTML rozbalí sám, ale skokově. Skript
// místo toho plynule animuje výšku odpovědi metodou animate()
// (Web Animations API). Bez JavaScriptu FAQ funguje dál, jen bez animace.
// ---------------------------------------------------------

var faqItems = document.querySelectorAll(".faq details");

for (var f = 0; f < faqItems.length; f++) {
    faqItems[f].querySelector("summary").addEventListener("click", function (event) {
        if (reduceMotion) { return; }           // bez animací necháme výchozí chování
        event.preventDefault();                 // rozbalení řídíme sami

        var details = event.currentTarget.parentElement;
        var answer = details.querySelector("p");

        if (!details.open) {
            // ROZBALENÍ: nejdřív otevřeme, pak výšku animujeme od 0 na skutečnou
            details.open = true;
            answer.animate(
                [{ height: "0px", opacity: 0 }, { height: answer.offsetHeight + "px", opacity: 1 }],
                { duration: 260, easing: "ease-out" }
            );
        } else {
            // SBALENÍ: animujeme výšku na 0 a teprve po skončení <details> zavřeme
            var closing = answer.animate(
                [{ height: answer.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }],
                { duration: 200, easing: "ease-in" }
            );
            closing.onfinish = function () { details.open = false; };
        }
    });
}


// ---------------------------------------------------------
// 8) DETAIL HERNÍ SCÉNY
// Každá karta hry má tlačítko „Zobrazit detail“. Kliknutí přepne
// atribut aria-expanded a třídu "is-open" na kartě; CSS pak detail
// plynule rozbalí (animace výšky přes grid-template-rows).
// ---------------------------------------------------------

var detailButtons = document.querySelectorAll(".detail-toggle");

for (var d = 0; d < detailButtons.length; d++) {
    detailButtons[d].addEventListener("click", function (event) {
        var button = event.currentTarget;
        var card = button.closest(".card");
        var open = button.getAttribute("aria-expanded") !== "true";

        button.setAttribute("aria-expanded", open ? "true" : "false");
        button.querySelector(".detail-text").textContent = open ? "Skrýt detail" : "Zobrazit detail";
        card.classList.toggle("is-open", open);
    });
}


// ---------------------------------------------------------
// 9) GRAF HERNÍHO VÝKONU A AKCELERACE DLSS 4   (stránka poradce.html)
// Z pole perfCards se vykreslí šest sloupců. Výška sloupce = relativní
// herní výkon bez akcelerace (RTX 5090 = 100, zdroj: TechPowerUp).
// Přepínač "S DLSS 4" přidá nad sloupec šrafovanou část = snímky,
// které navíc dopočítá umělá inteligence. Násobek 4,3 je průměr,
// který uvádí NVIDIA (4K, max. nastavení, DLSS 4 s Multi Frame
// Generation) – jde tedy o odhad, ne o měření konkrétní hry.
// ---------------------------------------------------------
var perfChart = document.querySelector("#perf-chart");
var perfDetail = document.querySelector("#perf-detail");

if (perfChart && perfDetail) {
    var DLSS_FACTOR = 4.3;      // průměrný násobek snímků podle NVIDIA
    var perfCards = [
        { name: "RTX 5060",    perf: 30,  vram: "8 GB",      tops: 614,  res: "1080p",      shop: "https://www.datart.cz/graficke-karty-nvidia-geforce-rtx-5060" },
        { name: "RTX 5060 Ti", perf: 35,  vram: "8 / 16 GB", tops: 759,  res: "1080p",      shop: "https://www.alza.cz/18914811.htm" },
        { name: "RTX 5070",    perf: 45,  vram: "12 GB",     tops: 988,  res: "1440p",      shop: "https://www.alza.cz/18914813.htm" },
        { name: "RTX 5070 Ti", perf: 57,  vram: "16 GB",     tops: 1406, res: "1440p",      shop: "https://www.datart.cz/graficke-karty-nvidia-geforce-rtx-rady-50" },
        { name: "RTX 5080",    perf: 66,  vram: "16 GB",     tops: 1801, res: "1440p / 4K", shop: "https://www.alza.cz/18914815.htm" },
        { name: "RTX 5090",    perf: 100, vram: "32 GB",     tops: 3352, res: "4K",         shop: "https://www.datart.cz/graficke-karty-nvidia-geforce-rtx-rady-50" }
    ];
    var perfMode = "native";    // "native" nebo "dlss"
    var perfSelected = 2;       // na začátku je vybraná RTX 5070
    var perfCompare = 5;        // porovnání s RTX 5090

    // Vytvoření sloupců (jednou). Každý sloupec je tlačítko, aby šel vybrat i klávesnicí.
    perfCards.forEach(function (card, index) {
        var col = document.createElement("button");
        col.type = "button";
        col.className = "perf-col";
        col.setAttribute("aria-label", card.name + ": zobrazit detail");
        col.innerHTML = '<span class="perf-val"></span>' +
                        '<span class="perf-bar"><span class="perf-native"></span><span class="perf-ai"></span></span>' +
                        '<span class="perf-name">' + card.name + '</span>';
        col.addEventListener("click", function () {
            perfSelected = index;
            renderPerf();
        });
        perfChart.appendChild(col);
    });

    // Překreslení grafu podle režimu a vybrané karty.
    function renderPerf() {
        var dlss = perfMode === "dlss";
        var max = dlss ? 100 * DLSS_FACTOR : 100;            // měřítko osy
        var cols = perfChart.querySelectorAll(".perf-col");
        perfChart.classList.toggle("is-dlss", dlss);   // CSS podle třídy ukáže šrafovanou část

        cols.forEach(function (col, i) {
            var card = perfCards[i];
            var total = dlss ? card.perf * DLSS_FACTOR : card.perf;
            var bar = col.querySelector(".perf-bar");
            // Výška celého sloupce v % prostoru grafu (85 % = rezerva na popisky).
            bar.style.height = (total / max * 85) + "%";
            // Podíl vykreslených snímků uvnitř sloupce (nativně 100 %, s DLSS 1/4,3).
            col.querySelector(".perf-native").style.height = (dlss ? 100 / DLSS_FACTOR : 100) + "%";
            col.querySelector(".perf-val").textContent = dlss ? "≈" + Math.round(total) : card.perf;
            col.classList.toggle("is-selected", i === perfSelected);
            col.setAttribute("aria-pressed", i === perfSelected ? "true" : "false");
        });
        renderDetail();
    }

    // Detail vybrané karty: dva pruhy, násobek a pás snímků.
    function renderDetail() {
        var c = perfCards[perfSelected];
        var dlss = perfMode === "dlss";
        var withAi = Math.round(c.perf * DLSS_FACTOR);
        var frames = "";
        // 8 políček = stejný časový úsek. Nativně se v něm stihnou 2 snímky (R),
        // s DLSS 4 se za každý vykreslený snímek přidají 3 snímky z AI.
        for (var f = 0; f < 8; f++) {
            if (dlss) frames += f % 4 === 0 ? '<span class="frame is-r">R</span>' : '<span class="frame is-g">AI</span>';
            else frames += f % 4 === 0 ? '<span class="frame is-r">R</span>' : '<span class="frame">–</span>';
        }
        perfDetail.innerHTML =
            '<p class="label green">VYBRANÁ KARTA // ' + c.res.toUpperCase() + '</p>' +
            '<h3>' + c.name + '</h3>' +
            '<div class="perf-row"><span class="label"><span>Nativní výkon</span><b class="white">' + c.perf + '</b></span>' +
            '<span class="perf-track"><span class="perf-fill"></span></span></div>' +
            '<div class="perf-row"><span class="label"><span>S DLSS 4 (odhad)</span><b class="green">≈ ' + withAi + '</b></span>' +
            '<span class="perf-track"><span class="perf-fill is-ai"></span></span></div>' +
            '<div><span class="perf-x">' + (dlss ? "4,3×" : "1×") + '</span> <span class="label">' +
            (dlss ? "víc zobrazených snímků" : "bez akcelerace") + '</span></div>' +
            '<div class="frames' + (reduceMotion ? "" : " is-playing") + '">' + frames + '</div>' +
            '<p class="perf-calc">VÝPOČET: ' + c.perf + ' × 4,3 = <b>' + (c.perf * DLSS_FACTOR).toFixed(1).replace(".", ",") + '</b> ≈ ' + withAi +
            '<br>OPROTI RTX 5060: ' + c.perf + ' / 30 = <b>' + (c.perf / 30).toFixed(2).replace(".", ",") + '×</b> vyšší nativní výkon</p>' +
            '<div class="perf-compare"><label class="label" for="perf-vs">POROVNAT S KARTOU</label><select id="perf-vs">' +
            perfCards.map(function (o, k) { return '<option value="' + k + '"' + (k === perfCompare ? " selected" : "") + '>' + o.name + '</option>'; }).join("") +
            '</select><p class="perf-diff" id="perf-diff"></p></div>' +
            '<p class="label">' + c.vram + ' GDDR7 · ' + c.tops.toLocaleString("cs-CZ") + ' AI TOPS</p>' +
            '<div class="card-links"><a href="https://www.nvidia.com/en-eu/geforce/graphics-cards/compare/" target="_blank" rel="noopener noreferrer">Specifikace ↗</a>' +
            '<a href="' + c.shop + '" target="_blank" rel="noopener noreferrer">Koupit ↗</a></div>';

        // Porovnání dvou karet: rozdíl výkonu v procentech = (výkon B / výkon A - 1) × 100
        var vs = perfDetail.querySelector("#perf-vs");
        var diffEl = perfDetail.querySelector("#perf-diff");
        function showDiff() {
            perfCompare = Number(vs.value);
            var o = perfCards[perfCompare];
            var diff = Math.round((o.perf / c.perf - 1) * 100);
            diffEl.className = "perf-diff " + (diff >= 0 ? "up" : "down");
            diffEl.textContent = diff === 0 ? "Stejná karta" : o.name + " je o " + Math.abs(diff) + " % " + (diff > 0 ? "rychlejší" : "pomalejší");
        }
        vs.addEventListener("change", showDiff);
        showDiff();

        // Postupné zobrazení políček snímků (zpoždění podle pořadí).
        perfDetail.querySelectorAll(".frame").forEach(function (el, i) {
            el.style.animationDelay = (i * 0.08) + "s";
        });
        // Pruhy se vyplní až po vložení do stránky, aby se přechod šířky přehrál.
        var fills = perfDetail.querySelectorAll(".perf-fill");
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                fills[0].style.width = (c.perf / (100 * DLSS_FACTOR) * 100) + "%";
                fills[1].style.width = (dlss ? withAi / (100 * DLSS_FACTOR) * 100 : 0) + "%";
            });
        });
    }

    // Přepínač režimu Nativně / S DLSS 4.
    document.querySelectorAll(".perf-mode").forEach(function (btn) {
        btn.addEventListener("click", function () {
            perfMode = btn.dataset.mode;
            document.querySelectorAll(".perf-mode").forEach(function (b) {
                var on = b === btn;
                b.classList.toggle("is-active", on);
                b.setAttribute("aria-pressed", on ? "true" : "false");
            });
            renderPerf();
        });
    });

    // Graf se "nafoukne" až ve chvíli, kdy ho uživatel uvidí na obrazovce.
    if ("IntersectionObserver" in window && !reduceMotion) {
        var perfObserver = new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) { renderPerf(); perfObserver.disconnect(); }
        }, { threshold: 0.3 });
        perfObserver.observe(perfChart);
    } else {
        renderPerf();
    }
}


// ---------------------------------------------------------
// 10) ODPOČÍTÁNÍ ČÍSEL V BANNERU   (stránka index.html)
// Čísla s atributem data-count se po zobrazení banneru
// rozběhnou od nuly k cílové hodnotě (cca 1,2 s).
// ---------------------------------------------------------
var counters = document.querySelectorAll("[data-count]");

if (counters.length && "IntersectionObserver" in window && !reduceMotion) {
    var countObserver = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            var target = Number(el.dataset.count);
            var start = performance.now();
            function step(now) {
                var t = Math.min((now - start) / 1200, 1);
                var eased = 1 - Math.pow(1 - t, 3);          // zpomalení na konci
                el.textContent = Math.round(target * eased).toLocaleString("cs-CZ");
                if (t < 1) requestAnimationFrame(step);
            }
            el.textContent = "0";
            requestAnimationFrame(step);
            obs.unobserve(el);
        });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObserver.observe(el); });
}


// ---------------------------------------------------------
// 11) PARALAXA BANNERU   (stránka index.html)
// Při pohybu myši nad bannerem se obrázek karty jemně posune
// opačným směrem. JS jen nastaví CSS proměnné --px a --py
// (hodnoty -0,5 až 0,5); samotný posun počítá CSS (transform).
// ---------------------------------------------------------
var promo = document.querySelector("#promo-banner");

if (promo && !reduceMotion) {
    promo.addEventListener("pointermove", function (event) {
        var box = promo.getBoundingClientRect();
        promo.style.setProperty("--px", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
        promo.style.setProperty("--py", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
    });
    promo.addEventListener("pointerleave", function () {
        promo.style.setProperty("--px", 0);
        promo.style.setProperty("--py", 0);
    });
}


// ---------------------------------------------------------
// 12) ŽEBŘÍČEK TŘÍD V BANNERU DO   (stránka poradce.html)
// Průměrný herní výkon třídy = součet výkonů modelů / počet modelů
// (data z grafu 05, část 9). Kliknutí na třídu zvýrazní kartu v katalogu.
// ---------------------------------------------------------
var ladder = document.querySelector("#class-ladder");

if (ladder && typeof perfCards !== "undefined") {
    var ladderClasses = [
        { mark: "xx60", models: [0, 1] },
        { mark: "xx70", models: [2, 3] },
        { mark: "xx80", models: [4] },
        { mark: "xx90", models: [5] }
    ];
    var ladderCalc = document.querySelector("#ladder-calc");

    ladderClasses.forEach(function (cls, level) {
        var values = cls.models.map(function (m) { return perfCards[m].perf; });
        var sum = values.reduce(function (a, b) { return a + b; }, 0);
        cls.avg = sum / values.length;
        cls.formula = values.length > 1 ? "(" + values.join(" + ") + ") / " + values.length + " = " + cls.avg.toFixed(1).replace(".", ",") : values[0] + " (jeden model)";

        var step = document.createElement("button");
        step.type = "button";
        step.className = "ladder-step";
        step.innerHTML = '<span class="ladder-val">' + Math.round(cls.avg) + '</span><span class="ladder-bar"></span><span class="ladder-name">RTX ' + cls.mark + '</span>';
        step.addEventListener("click", function () {
            ladder.querySelectorAll(".ladder-step").forEach(function (s) { s.classList.remove("is-selected"); });
            step.classList.add("is-selected");
            ladderCalc.textContent = "RTX " + cls.mark + ": " + cls.formula + " → modely: " + cls.models.map(function (m) { return perfCards[m].name; }).join(", ");
            var card = document.querySelector('.class-card[data-level="' + level + '"]');
            if (card) {
                card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
                card.classList.remove("is-flash");
                void card.offsetWidth;            // restart animace
                card.classList.add("is-flash");
            }
        });
        ladder.appendChild(step);
    });

    // Sloupce vyrostou, až když je banner vidět.
    function growLadder() {
        ladder.querySelectorAll(".ladder-bar").forEach(function (bar, i) {
            bar.style.height = (ladderClasses[i].avg / 100 * 120) + "px";
        });
    }
    if ("IntersectionObserver" in window && !reduceMotion) {
        var ladderObserver = new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) { growLadder(); ladderObserver.disconnect(); }
        }, { threshold: 0.4 });
        ladderObserver.observe(ladder);
    } else {
        growLadder();
    }
}


// ---------------------------------------------------------
// 13) DYNAMIKA CELÉHO WEBU   (všechny stránky)
// a) ukazatel posunu stránky – JS nastaví CSS proměnnou --scroll (0 až 1)
// b) "vlnka" po kliknutí na tlačítka, karty a sloupce grafu
// ---------------------------------------------------------
var progress = document.createElement("div");
progress.className = "scroll-progress";
progress.setAttribute("aria-hidden", "true");
document.body.appendChild(progress);

function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty("--scroll", max > 0 ? (window.scrollY / max).toFixed(4) : 0);
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

if (!reduceMotion) {
    var rippleTargets = ".button, .hub-card, .class-card, .perf-col, .perf-mode, .ladder-step, .tab, .detail-toggle, .faq-question, .route-steps a, .card-links a, .shop-link";
    document.addEventListener("click", function (event) {
        var target = event.target.closest(rippleTargets);
        if (!target) return;
        var box = target.getBoundingClientRect();
        var size = Math.max(box.width, box.height) * 2;
        var wave = document.createElement("span");
        wave.className = "ripple";
        wave.style.width = wave.style.height = size + "px";
        wave.style.left = (event.clientX - box.left - size / 2) + "px";
        wave.style.top = (event.clientY - box.top - size / 2) + "px";
        target.classList.add("has-ripple");
        target.appendChild(wave);
        setTimeout(function () { wave.remove(); }, 700);
    });
}
