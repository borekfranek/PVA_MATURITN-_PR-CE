# Název projektu

Vidíš víc – grafická komunikace pro herní technologie NVIDIA GeForce RTX (maturitní práce: Tvorba rebrandu a realizace grafické komunikace technologické značky NVIDIA)

# Stručný popis projektu

Jednostránkový responzivní web, který je součástí školního konceptu grafické komunikace „Vidíš víc“. Web je rozdělen podle marketingového modelu STDC:

| Sekce | Fáze STDC | Obsah |
|---|---|---|
| Úvod (`#uvod`) | SEE | slogan, úvodní text, CTA tlačítko, symbol kampaně |
| Technologie a Hry (`#technologie`, `#hry`) | THINK | vysvětlení Ray Tracingu, DLSS a Reflexu, ukázky použití |
| Srovnání (`#srovnani`) | THINK | interaktivní posuvník „bez RTX / s RTX“ |
| Slovníček (`#slovnicek`) | THINK | vysvětlení pojmů (FPS, latence, upscaling…) |
| Poradce (`#poradce`) | DO | formulář, který doporučí třídu grafické karty |
| Jak začít (`#jak-zacit`) | DO | tři kroky od výběru karty ke hraní |
| Checklist (`#tipy`) | CARE | zaškrtávací seznam tipů pro lepší výkon s počítadlem |
| Podpora (`#podpora`) | CARE | časté otázky, newsletter |

Jde o školní nekomerční projekt. Není to oficiální materiál společnosti NVIDIA. Logo „Vidíš víc“, barevná paleta a grafické prvky jsou vlastní návrh studenta.

# Použité technologie

- HTML5 (sémantické značky `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS proměnné, Flexbox, CSS Grid, media queries, přístup mobile-first)
- JavaScript (bez knihoven)
- Písmo Inter (Google Fonts), záložní písma systémová
- Grafika: SVG (logo, pozadí hero sekce)

# Popis JavaScriptové funkce

Soubor: `js/script.js`, propojen v `index.html` před koncem `</body>` (`<script src="js/script.js"></script>`).

1. **Poradce výběru třídy karty (hlavní funkční prvek)** – formulář `#advisor-form` v sekci DO. Po odeslání funkce zablokuje načtení stránky (`preventDefault`), zkontroluje, že jsou vybrány obě možnosti, sečte body za rozlišení (0–2) a styl hraní (0–2) a podle součtu vybere jednu ze čtyř tříd karet. Výsledek vypíše do prvku `#advisor-result` včetně doporučených technologií (DLSS, Reflex, Ray Tracing).
2. **Záložky technologií** – kliknutí nebo šipky na klávesnici přepínají panely `.tab-panel` (atribut `hidden`, třída `is-active`).
3. **Mobilní menu** – tlačítko `.menu-toggle` přidává/odebírá třídu `is-open` na navigaci; zavírá se i klávesou Escape nebo po kliknutí na odkaz.
4. **Ověření e-mailu** – formulář newsletteru kontroluje tvar e-mailu a zobrazí zprávu (nic se neodesílá).
5. **Srovnání bez RTX / s RTX** – posuvník `#compare-range` zapisuje svou hodnotu do CSS proměnné `--pozice`; CSS podle ní ořízne horní scénu (`clip-path`) a posune dělicí čáru.
6. **Checklist tipů** – po každé změně checkboxu v `#checklist` skript spočítá zaškrtnuté položky a aktualizuje text a ukazatel `<progress>`.
7. **Tlačítko „Zpět nahoru“ a stín hlavičky** – odkaz `#to-top` dostane třídu `is-visible`, když je stránka odrolovaná o víc než 600 px; hlavička dostane `is-scrolled` (stín).
8. **Objevování při rolování** – `IntersectionObserver` přidá prvkům s třídou `reveal` třídu `is-shown`, jakmile se objeví na obrazovce. Bez JavaScriptu (nebo se zapnutým „omezit animace“) je obsah vidět normálně.
9. **Aktuální sekce v menu** – odkaz na sekci, která je uprostřed obrazovky, dostane třídu `is-current`.
10. **Fotky z her místo ilustrací** – obrázky karet mají atributy `data-foto` a `data-zdroj`. Skript zkusí fotku načíst (`new Image()`); když soubor v `img/hry/` existuje, vymění SVG ilustraci za fotku a doplní popisek se zdrojem. Když neexistuje, zůstane ilustrace.
11. **Světlo za myší** – pozice myši se zapisuje do CSS proměnných `--mx` a `--my` na pozadí stránky (`#bg-fx`), kde CSS vykreslí zelené světlo.

CSS se na prvky odkazuje přes třídy `.is-open`, `.is-active`, `.is-ok`, `.is-error`, `.is-visible`, `.is-scrolled`, `.is-shown`, `.is-current`, `.is-new` a proměnnou `--pozice`.

Animace (paprsky v úvodu, běžící pruh, vznášející se logo, vyjíždění panelů) jsou čistě v CSS přes `@keyframes`.

# Popis struktury složek

```
nvidia-web/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/
│   ├── logo.svg                  základní barevné logo
│   ├── logo-cernobile.svg        černobílá varianta
│   ├── logo-inverzni.svg         inverzní varianta
│   ├── logo-svetle-pozadi.svg    varianta pro světlé pozadí
│   ├── logo-tmave-pozadi.svg     varianta pro tmavé pozadí
│   ├── hero-bg.svg               pozadí hero sekce
│   ├── hry/                      volitelné snímky ze her (cyberpunk-2077.jpg, alan-wake-2.jpg, hogwarts-legacy.jpg)
│   ├── hra-neonove-mesto.svg     ilustrace ke kartě Cyberpunk 2077
│   ├── hra-temny-les.svg         ilustrace ke kartě Alan Wake 2
│   ├── hra-hrad.svg              ilustrace ke kartě Hogwarts Legacy
│   ├── tech-ray-tracing.svg      schéma Ray Tracingu
│   ├── tech-dlss.svg             schéma DLSS
│   └── tech-reflex.svg           schéma Reflexu
└── README.md
```

# Postup publikovaní webu

1. Otevřít FTP klienta (např. FileZilla).
2. Připojit se přidělenými údaji: server, uživatelské jméno, heslo (port 21).
3. Na straně serveru přejít do kořenové složky webu (složka z přidělené adresy).
4. Nahrát obsah složky `nvidia-web` (`index.html`, složky `css`, `js`, `img` a `README.md`) se zachováním struktury.
5. Otevřít přidělenou adresu v prohlížeči a ověřit: načtení stránky, stylů, obrázků, funkčnost JavaScriptu, odkazů a zobrazení na mobilu.

# Odkaz na publikovanou verzi

DOPLNIT: přidělená adresa webu (ověřeno dne: DOPLNIT)
