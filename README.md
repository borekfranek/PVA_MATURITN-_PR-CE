[README.md](https://github.com/user-attachments/files/36292203/README.md)
# Název projektu

Vidíš víc – grafická komunikace pro herní technologie NVIDIA GeForce RTX (maturitní práce: Tvorba rebrandu a realizace grafické komunikace technologické značky NVIDIA)

# Stručný popis projektu

Verze 4.0 (13. 12. 2026). Rozvržení vychází z návrhu „Technický spis“, který jsem vytvořil v nástroji Google Stitch (projekt sdílený s vedoucím práce: https://stitch.google.com/projects/13393351704120300659). Stitch exportuje kód s knihovnou Tailwind z CDN, proto jsem návrh přepsal do vlastního HTML a CSS a napojil na svůj JavaScript. Jednostránkový responzivní web, který je součástí školního konceptu grafické komunikace „Vidíš víc“. Web je rozdělen podle marketingového modelu STDC:

| Sekce | Fáze STDC | Obsah |
|---|---|---|
| Úvod (`#uvod`) | SEE | claim, rovnice RTX, panel s konceptem karty, číselné dlaždice, CTA |
| Technologie a Hry (`#technologie`, `#hry`) | THINK | záložky, posuvník před/po (noční ulice), tabulka matice přínosů, tři herní scénáře |
| Poradce (`#poradce`) | DO | formulář, který doporučí třídu karty (xx60–xx90) a zvýrazní ji v katalogu |
| Podpora (`#podpora`) | CARE | časté otázky (5× `details`), newsletter |

Jde o školní nekomerční projekt. Není to oficiální materiál společnosti NVIDIA. Logo „Vidíš víc“, barevná paleta a grafické prvky jsou vlastní návrh studenta.

# Použité technologie

- HTML5 (sémantické značky `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS proměnné, Flexbox, CSS Grid, media queries, přístup mobile-first)
- JavaScript (bez knihoven)
- Písma Space Grotesk, Inter a JetBrains Mono uložená ve složce `fonts` (WOFF2, licence SIL OFL, zdroj Fontsource) – web nepotřebuje Google Fonts
- Grafika: SVG (logo a jeho varianty – vlastní návrh), JPG (6 ilustrací vygenerovaných v Google Stitch při návrhu webu: koncept karty, dvě verze noční ulice, tři herní scény)

# Popis JavaScriptové funkce

Soubor: `js/script.js`, propojen v `index.html` před koncem `</body>` (`<script src="js/script.js"></script>`).

1. **Poradce výběru třídy karty (hlavní funkční prvek)** – formulář `#advisor-form` v sekci DO. Po odeslání funkce zablokuje načtení stránky (`preventDefault`), zkontroluje, že jsou vybrány obě možnosti, sečte body za rozlišení (0–2) a styl hraní (0–2) a podle součtu vybere jednu ze čtyř tříd karet. Výsledek vypíše do prvku `#advisor-result`: doporučenou třídu, krátký popis, doporučené technologie (DLSS, Reflex, Ray Tracing) a cílový profil (rozlišení a orientační FPS).
2. **Záložky technologií** – kliknutí nebo šipky na klávesnici přepínají panely `.tab-panel` (atribut `hidden`, třída `is-active`).
3. **Mobilní menu** – tlačítko `.menu-toggle` přidává/odebírá třídu `is-open` na navigaci; zavírá se i klávesou Escape nebo po kliknutí na odkaz.
4. **Ověření e-mailu** – formulář newsletteru kontroluje tvar e-mailu a zobrazí zprávu (nic se neodesílá).
5. **Posuvník před/po** – `input type="range"` nastavuje CSS proměnnou `--pos`, podle které se ořezává obrázek ulice bez Ray Tracingu; zároveň přepisuje štítek „POSUN: xx %“.
6. **Aktuální sekce v menu** – `IntersectionObserver` přidá odkazu na právě čtenou sekci třídu `is-current`.

Poradce navíc zvýrazní doporučenou třídu v katalogu (třídy `has-result` a `is-recommended`, atribut `data-level`).

CSS se na prvky odkazuje přes třídy `.is-open`, `.is-active`, `.is-current`, `.is-recommended`, `.is-ok`, `.is-error`.

# Popis struktury složek

```
nvidia-web/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── fonts/                        písma WOFF2 + licence (SIL OFL)
├── img/
│   ├── logo.svg + 4 varianty     symbol Paprsek
│   ├── logo-horizontalni*.svg    skladba symbol + název vedle sebe
│   ├── logo-vertikalni*.svg      skladba symbol + název pod sebou
│   ├── stitch-gpu.jpg            koncept karty (hero, Google Stitch)
│   ├── stitch-ulice-bez.jpg      noční ulice bez RT (posuvník, Google Stitch)
│   ├── stitch-ulice-rt.jpg       noční ulice s RT (posuvník, Google Stitch)
│   ├── stitch-kyberpunk.jpg, stitch-les.jpg, stitch-okruh.jpg   herní scény
│   ├── hero-bg.png               snímek úvodní sekce (pro dokumentaci)
│   └── mockup.png                náhled webu na monitoru a mobilu
└── README.md
```

# Postup publikovaní webu

1. Otevřít FTP klienta (např. FileZilla).
2. Připojit se přidělenými údaji: server, uživatelské jméno, heslo (port 21).
3. Na straně serveru přejít do kořenové složky webu (složka z přidělené adresy).
4. Nahrát obsah složky `nvidia-web` (`index.html`, složky `css`, `js`, `img`, `fonts` a `README.md`) se zachováním struktury.
5. Otevřít přidělenou adresu v prohlížeči a ověřit: načtení stránky, stylů, obrázků, funkčnost JavaScriptu, odkazů a zobrazení na mobilu.

# Odkaz na publikovanou verzi

Web zatím není nahraný na školní server. Po nahrání přes FTP sem doplním přidělenou adresu a datum ověření.

Zdrojový kód: https://github.com/borekfranek/PVA_MATURITN-_PR-CE
