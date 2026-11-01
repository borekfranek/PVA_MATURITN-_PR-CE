# Název projektu

Vidíš víc – grafická komunikace pro herní technologie NVIDIA GeForce RTX (maturitní práce: Tvorba rebrandu a realizace grafické komunikace technologické značky NVIDIA)

# Stručný popis projektu

Jednostránkový responzivní web, který je součástí školního konceptu grafické komunikace „Vidíš víc“. Web je rozdělen podle marketingového modelu STDC:

| Sekce | Fáze STDC | Obsah |
|---|---|---|
| Úvod (`#uvod`) | SEE | slogan, úvodní text, CTA tlačítko, symbol kampaně |
| Technologie a Hry (`#technologie`, `#hry`) | THINK | vysvětlení Ray Tracingu, DLSS a Reflexu, ukázky použití |
| Poradce (`#poradce`) | DO | formulář, který doporučí třídu grafické karty |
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

CSS se na prvky odkazuje přes třídy `.is-open`, `.is-active`, `.is-ok`, `.is-error`.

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
│   └── hero-bg.svg               pozadí hero sekce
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
