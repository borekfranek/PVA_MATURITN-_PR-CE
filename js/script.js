// =========================================================
// VIDÍŠ VÍC – JavaScript (js/script.js)
//
// Soubor je rozdělený na části, každá dělá jednu věc:
//   1) mobilní menu (hamburger)
//   2) záložky technologií
//   3) poradce – doporučení třídy karty (hlavní funkce webu)
//   4) kontrola e-mailu v newsletteru
//   5) posuvník srovnání bez RTX / s RTX
//   6) checklist s počítadlem
//   7) tlačítko „Zpět nahoru“ a stín hlavičky
//   8) objevování prvků při rolování
//   9) zvýraznění aktuální sekce v menu
//  10) výměna ilustrací za fotky z her (když jsou ve složce img/hry/)
//  11) světlo v pozadí, které jde za myší
//
// Princip je skoro všude stejný:
//   najít prvek v HTML → reagovat na událost (klik, posun…)
//   → změnit třídu / atribut / text → CSS podle toho změní vzhled.
//
// Skript se načítá na konci <body>, takže všechny prvky už existují.
// =========================================================


// ---------------------------------------------------------
// 1) MOBILNÍ MENU
// Na mobilu je menu schované. Tlačítko ho otevře/zavře
// přidáním nebo odebráním třídy "is-open" (styl je v CSS).
// ---------------------------------------------------------

// querySelector vrátí první prvek, který odpovídá CSS selektoru
var menuButton = document.querySelector(".menu-toggle");
var navigation = document.querySelector(".navbar");

// open = true → otevřít, open = false → zavřít
// je to ve funkci, protože se to volá na třech místech
function setMenu(open) {
    // aria-expanded říká čtečce, jestli je menu otevřené
    // (a CSS podle toho mění čárky na křížek)
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    menuButton.setAttribute("aria-label", open ? "Zavřít navigaci" : "Otevřít navigaci");
    // toggle(třída, true/false) – true přidá, false odebere
    navigation.classList.toggle("is-open", open);
}

// klik na hamburger → přepnout na opačný stav
menuButton.addEventListener("click", function () {
    var isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);   // ! = opak
});

// po kliknutí na odkaz v menu se menu zavře (jinak by zůstalo přes stránku)
var navigationLinks = navigation.querySelectorAll("a");
for (var i = 0; i < navigationLinks.length; i++) {
    navigationLinks[i].addEventListener("click", function () {
        setMenu(false);
    });
}

// zavření klávesou Escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        setMenu(false);
    }
});


// ---------------------------------------------------------
// 2) ZÁLOŽKY TECHNOLOGIÍ
// Klik na záložku ukáže její panel, ostatní schová.
// Která záložka patří ke kterému panelu, je v HTML
// v atributu aria-controls (obsahuje id panelu).
// ---------------------------------------------------------

var tabs = document.querySelectorAll(".tab");
var panels = document.querySelectorAll(".tab-panel");

// selectedTab = tlačítko záložky, na které se kliklo
function showTab(selectedTab) {

    // projde všechny záložky, "aktivní" bude jen ta vybraná
    for (var t = 0; t < tabs.length; t++) {
        var isSelected = tabs[t] === selectedTab;
        tabs[t].classList.toggle("is-active", isSelected);
        tabs[t].setAttribute("aria-selected", isSelected ? "true" : "false");
        // tabindex 0 = jde na ni klávesou Tab, -1 = nejde (mezi záložkami se jezdí šipkami)
        tabs[t].setAttribute("tabindex", isSelected ? "0" : "-1");
    }

    // panel se schová (hidden = true), když jeho id nesedí s aria-controls vybrané záložky
    for (var p = 0; p < panels.length; p++) {
        panels[p].hidden = panels[p].id !== selectedTab.getAttribute("aria-controls");
    }
}

for (var k = 0; k < tabs.length; k++) {

    // myš – event.currentTarget je záložka, na které je posluchač
    tabs[k].addEventListener("click", function (event) {
        showTab(event.currentTarget);
    });

    // klávesnice – šipky doleva/doprava
    tabs[k].addEventListener("keydown", function (event) {
        // pozice záložky v seznamu (0, 1 nebo 2).
        // querySelectorAll nevrací pravé pole, proto ten zápis přes Array.prototype
        var index = Array.prototype.indexOf.call(tabs, event.currentTarget);
        var next = null;

        // % (zbytek po dělení) zařídí, že po poslední jde zase první
        if (event.key === "ArrowRight") { next = tabs[(index + 1) % tabs.length]; }
        if (event.key === "ArrowLeft")  { next = tabs[(index - 1 + tabs.length) % tabs.length]; }

        if (next) {
            showTab(next);
            next.focus();   // fokus se přesune na novou záložku
        }
    });
}


// ---------------------------------------------------------
// 3) PORADCE – DOPORUČENÍ TŘÍDY KARTY (hlavní funkce)
//
// K čemu: návštěvník ve fázi DO (STDC) dostane konkrétní radu.
// Jak:    vybere rozlišení a styl hraní, obojí má hodnotu 0–2.
//         Hodnoty se sečtou (0–4) a podle součtu se vybere třída.
// HTML:   #advisor-form   formulář
//         #resolution     select s rozlišením
//         #style          select se stylem hraní
//         #advisor-result sem se vypíše výsledek
// ---------------------------------------------------------

var advisorForm = document.getElementById("advisor-form");
var advisorResult = document.getElementById("advisor-result");

// čtyři třídy karet jako pole objektů (index 0 = nejslabší, 3 = nejsilnější).
// Jsou tu obecná označení xx60–xx90, protože konkrétní modely se pořád mění.
var classes = [
    { name: "Základní třída", mark: "xx60", text: "Pohodlné hraní ve Full HD a první pokusy s DLSS." },
    { name: "Střední třída",  mark: "xx70", text: "Full HD na vysoké detaily a v klidu i 1440p." },
    { name: "Vyšší třída",    mark: "xx80", text: "Plynulé 1440p i 4K, a to i se zapnutým Ray Tracingem." },
    { name: "Špičková třída", mark: "xx90", text: "4K na maximum bez kompromisů." }
];

// "submit" = odeslání formuláře (klik na tlačítko nebo Enter)
advisorForm.addEventListener("submit", function (event) {

    // bez tohohle by se stránka znovu načetla a výsledek by zmizel
    event.preventDefault();

    // hodnota ze selectu je vždycky text: "0", "1", "2", nebo "" když nic nevybral
    var resolution = document.getElementById("resolution").value;
    var style = document.getElementById("style").value;

    // kontrola – obě otázky musí být vyplněné, jinak chyba a konec (return)
    if (resolution === "" || style === "") {
        advisorResult.innerHTML = '<p class="result-error">Vyber prosím rozlišení i styl hraní.</p>';
        return;
    }

    // Number() udělá z textu "2" číslo 2, jinak by "1" + "2" dalo "12"
    var score = Number(resolution) + Number(style);   // 0 až 4

    // součet → třída:
    //   0 nebo 1 → 0 (základní)
    //   2        → 1 (střední)
    //   3        → 2 (vyšší)
    //   4        → 3 (špičková)
    // zápis "podmínka ? a : b" = když platí podmínka, vezmi a, jinak b
    var level = score <= 1 ? 0 : score - 1;
    var chosen = classes[level];

    // tipy podle odpovědí – push() přidá položku na konec pole
    var tips = [];
    if (Number(resolution) >= 1) { tips.push("Zapni DLSS – v ostrém obraze přidá FPS."); }
    if (style === "0")           { tips.push("Zapni NVIDIA Reflex – zkrátí zpoždění mezi klikem a akcí."); }
    if (style === "2")           { tips.push("Zapni Ray Tracing pro realistické světlo a odrazy."); }
    // když nesedí nic z toho, dáme aspoň obecnou radu
    if (tips.length === 0) { tips.push("Na tvoje hraní stačí základní nastavení, technologie můžeš vyzkoušet později."); }

    // z pole tipů se poskládá HTML seznam
    var list = "";
    for (var n = 0; n < tips.length; n++) {
        list += "<li>" + tips[n] + "</li>";
    }

    // vložení výsledku do stránky
    advisorResult.innerHTML =
        '<div><p class="result-label">DOPORUČENÍ</p>' +
        "<h3>" + chosen.name + " (" + chosen.mark + ")</h3>" +
        "<p>" + chosen.text + "</p><ul>" + list + "</ul></div>";

    // Bliknutí rámečku (animace v CSS u .is-new).
    // Třída se nejdřív odebere a pak znovu přidá, aby se animace spustila i podruhé.
    // void advisorResult.offsetWidth přinutí prohlížeč si změnu „všimnout“ –
    // bez toho by odebrání a přidání třídy proběhlo naráz a animace by se nespustila.
    advisorResult.classList.remove("is-new");
    void advisorResult.offsetWidth;
    advisorResult.classList.add("is-new");
});


// ---------------------------------------------------------
// 4) NEWSLETTER – KONTROLA E-MAILU
// Kontroluje se jen tvar adresy, nic se nikam neposílá.
// ---------------------------------------------------------

var newsletterForm = document.getElementById("newsletter-form");
var emailInput = document.getElementById("email");
var message = document.getElementById("newsletter-message");

newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // trim() smaže mezery na začátku a na konci
    var email = emailInput.value.trim();

    // regulární výraz: něco @ něco . něco (bez mezer)
    // test() vrátí true, když text vzoru odpovídá
    var looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (looksValid) {
        message.textContent = "Díky! Ukázkové přihlášení proběhlo.";
        message.className = "form-message is-ok";      // zelená (CSS)
        newsletterForm.reset();                         // vyprázdní formulář
    } else {
        message.textContent = "Zadej prosím platný e-mail, třeba jmeno@example.cz.";
        message.className = "form-message is-error";   // červená (CSS)
        emailInput.focus();                             // kurzor zpátky do pole
    }
});


// ---------------------------------------------------------
// 5) SROVNÁNÍ BEZ RTX / S RTX
// Posuvník vrací 0–100. Hodnota se zapíše do CSS proměnné
// --pozice na #compare a CSS podle ní ořízne horní scénu
// a posune čáru. JS tu jen předává číslo, vzhled je celý v CSS.
// ---------------------------------------------------------

var compareBox = document.getElementById("compare");
var compareRange = document.getElementById("compare-range");

function updateCompare() {
    // k číslu se přidá "%", CSS potřebuje třeba "50%"
    compareBox.style.setProperty("--pozice", compareRange.value + "%");
}

// "input" se spouští průběžně při tažení
// ("change" by se spustil až po puštění myši)
compareRange.addEventListener("input", updateCompare);

// jednou hned na začátku, ať to sedí s výchozí hodnotou
updateCompare();


// ---------------------------------------------------------
// 6) CHECKLIST
// Po každém zaškrtnutí se spočítá, kolik je hotovo,
// a výsledek se zapíše do textu a do pruhu <progress>.
// ---------------------------------------------------------

var checklist = document.getElementById("checklist");
var checkboxes = checklist.querySelectorAll('input[type="checkbox"]');
var checklistProgress = document.getElementById("checklist-progress");
var checklistBar = document.getElementById("checklist-bar");

function updateChecklist() {
    var done = 0;
    for (var c = 0; c < checkboxes.length; c++) {
        if (checkboxes[c].checked) {
            done++;   // to samé jako done = done + 1
        }
    }

    checklistBar.value = done;   // pruh (max = 5 je v HTML)

    if (done === checkboxes.length) {
        checklistProgress.textContent = "Hotovo! Sestava je připravená.";
    } else {
        checklistProgress.textContent = "Hotovo " + done + " z " + checkboxes.length;
    }
}

// Posluchač je jen jeden, na celém <ul>.
// Událost "change" z checkboxu „probublá“ nahoru až k seznamu (event bubbling),
// takže není potřeba dávat posluchač ke každému checkboxu zvlášť.
checklist.addEventListener("change", updateChecklist);


// ---------------------------------------------------------
// 7) TLAČÍTKO „ZPĚT NAHORU“ + STÍN HLAVIČKY
// Samotný skok nahoru zvládne HTML (odkaz na #uvod).
// JS jen hlídá, jak daleko je stránka odrolovaná:
//   > 600 px → ukáže tlačítko nahoru
//   > 10 px  → přidá hlavičce stín
// ---------------------------------------------------------

var toTop = document.getElementById("to-top");
var header = document.getElementById("header");

function updateOnScroll() {
    // scrollY = o kolik pixelů je stránka posunutá od začátku
    toTop.classList.toggle("is-visible", window.scrollY > 600);
    header.classList.toggle("is-scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", updateOnScroll);
updateOnScroll();   // kdyby se stránka po obnovení otevřela uprostřed


// ---------------------------------------------------------
// 8) OBJEVOVÁNÍ PRVKŮ PŘI ROLOVÁNÍ
// Prvky s třídou "reveal" jsou na začátku průhledné (CSS).
// IntersectionObserver hlídá, kdy se prvek dostane na obrazovku,
// a pak mu přidá třídu "is-shown" → CSS ho plynule ukáže.
// Je to lepší než počítat pozice ve "scroll" události,
// protože prohlížeč to řeší sám a stránka se nezpomaluje.
// ---------------------------------------------------------

var revealItems = document.querySelectorAll(".reveal");

// Starší prohlížeč IntersectionObserver nemusí znát.
// Pak se rovnou ukáže všechno, aby nic nezůstalo neviditelné.
if ("IntersectionObserver" in window) {

    var revealObserver = new IntersectionObserver(function (entries) {
        // entries = seznam prvků, u kterých se něco změnilo
        for (var r = 0; r < entries.length; r++) {
            // isIntersecting = prvek je aspoň kouskem na obrazovce
            if (entries[r].isIntersecting) {
                entries[r].target.classList.add("is-shown");
                // stačí jednou, pak už se prvek hlídat nemusí
                revealObserver.unobserve(entries[r].target);
            }
        }
    }, {
        threshold: 0.15   // spustí se, když je vidět aspoň 15 % prvku
    });

    for (var v = 0; v < revealItems.length; v++) {
        revealObserver.observe(revealItems[v]);
    }

} else {
    for (var w = 0; w < revealItems.length; w++) {
        revealItems[w].classList.add("is-shown");
    }
}


// ---------------------------------------------------------
// 9) ZVÝRAZNĚNÍ AKTUÁLNÍ SEKCE V MENU
// Podle toho, která sekce je zrovna uprostřed obrazovky,
// dostane odpovídající odkaz v menu třídu "is-current".
// Sekce bez odkazu v menu (slovníček, checklist) se přeskočí.
// ---------------------------------------------------------

var sections = document.querySelectorAll("main section[id]");

// zvýrazní odkaz, který vede na sekci s daným id
function setCurrentLink(id) {
    // querySelector vrátí null, když takový odkaz v menu není
    var link = navigation.querySelector('a[href="#' + id + '"]');
    if (!link) {
        return;   // sekce nemá odkaz v menu → necháme zvýrazněný ten předchozí
    }
    for (var l = 0; l < navigationLinks.length; l++) {
        navigationLinks[l].classList.toggle("is-current", navigationLinks[l] === link);
    }
}

if ("IntersectionObserver" in window) {

    // rootMargin zmenší „hlídanou oblast“ na úzký pruh uprostřed obrazovky
    // (45 % shora a 50 % zdola se nepočítá). Sekce, která tímhle pruhem
    // zrovna prochází, je ta aktuální.
    var sectionObserver = new IntersectionObserver(function (entries) {
        for (var s = 0; s < entries.length; s++) {
            if (entries[s].isIntersecting) {
                setCurrentLink(entries[s].target.id);
            }
        }
    }, {
        rootMargin: "-45% 0px -50% 0px"
    });

    for (var q = 0; q < sections.length; q++) {
        sectionObserver.observe(sections[q]);
    }
}


// ---------------------------------------------------------
// 10) FOTKY Z HER MÍSTO ILUSTRACÍ
// Obrázky her mají v HTML atribut data-foto (cesta k fotce)
// a data-zdroj (komu fotka patří).
// Skript zkusí fotku načíst „naslepo“ přes new Image():
//   - povede se (onload)  → vymění obrázek a doplní zdroj
//   - nepovede se         → nic se nestane, zůstane SVG ilustrace
// Díky tomu stačí fotku nahrát do img/hry/ a v kódu se nic neměnit.
// ---------------------------------------------------------

var photoImages = document.querySelectorAll("img[data-foto]");

// Je to ve funkci schválně: každé volání má vlastní proměnnou img.
// Kdyby to bylo rovnou v cyklu s var, onload by se spustil až po skončení
// cyklu a všechny by sahaly na poslední obrázek.
function loadPhoto(img) {
    var test = new Image();

    test.onload = function () {
        img.src = img.getAttribute("data-foto");

        // popisek se zdrojem – createElement vytvoří nový prvek <p>
        var credit = document.createElement("p");
        credit.className = "card-credit";
        credit.textContent = img.getAttribute("data-zdroj");
        // parentNode = rodič obrázku, tedy <div class="card-image">
        img.parentNode.appendChild(credit);
    };

    // nastavením src se začne načítat; když soubor neexistuje, spustí se onerror (nic nedělá)
    test.src = img.getAttribute("data-foto");
}

for (var f = 0; f < photoImages.length; f++) {
    loadPhoto(photoImages[f]);
}


// ---------------------------------------------------------
// 11) SVĚTLO ZA MYŠÍ (pozadí stránky)
// Při pohybu myši se její pozice zapíše do CSS proměnných --mx a --my
// na prvku #bg-fx. CSS tam vykreslí zelené světlo (radial-gradient).
// Navazuje to na slogan „Vidíš víc“ – kam posvítíš, tam vidíš.
// Na mobilu myš není, takže se tam nic nespustí.
// ---------------------------------------------------------

var bgFx = document.getElementById("bg-fx");

document.addEventListener("mousemove", function (event) {
    // clientX/clientY = pozice myši v okně (v pixelech)
    bgFx.style.setProperty("--mx", event.clientX + "px");
    bgFx.style.setProperty("--my", event.clientY + "px");
});
