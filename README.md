[README.md](https://github.com/user-attachments/files/36546076/README.md)
# Název projektu

NVIDIA GeForce RTX (maturitní práce: Tvorba rebrandu a realizace grafické komunikace technologické značky NVIDIA)

# Stručný popis projektu

Verze 5.4 (18. 12. 2026). Responzivní web o pěti samostatných stránkách, který je součástí školního návrhu evolučního rebrandingu komunikace herní řady NVIDIA GeForce RTX. Na webu vystupuje přímo značka NVIDIA GeForce RTX; slogan kampaně „Vidíš víc“ zůstává jen v tiskových a sociálních výstupech a v písemné práci. Rozvržení vychází z mého návrhu „Technický spis“ v nástroji Google Stitch (https://stitch.google.com/projects/13393351704120300659), přepsaného do vlastního HTML a CSS. Každá stránka odpovídá jedné fázi marketingového modelu STDC:

| Stránka | Fáze STDC | Obsah |
|---|---|---|
| `index.html` – Úvod | SEE | úvod se značkou NVIDIA GeForce RTX, rovnice RTX, fotorealistický banner s paralaxou a odpočtem čísel, panel s konceptem karty, číselné dlaždice, rozcestník na další kapitoly |
| `technologie.html` – Technologie | THINK | záložky Ray Tracing / DLSS / Reflex, posuvník před/po (noční ulice), matice přínosů |
| `hry.html` – Hry | THINK | tři herní scénáře s rozbalitelným detailem, doporučenou kartou a odkazy do e-shopů |
| `poradce.html` – Poradce | DO | formulář, který doporučí třídu karty (xx60–xx90), katalog s aktuálními modely RTX 50, graf herního výkonu s přepínačem akcelerace DLSS 4, tabulka specifikací a odkazy do e-shopů |
| `podpora.html` – Podpora | CARE | časté otázky s plynulým rozbalením, newsletter |

Všechny stránky mají stejnou hlavičku s navigací, patičku a odkazy na předchozí a další kapitolu.

Specifikace karet GeForce RTX řady 50 vycházejí ze srovnání na https://www.nvidia.com/en-eu/geforce/graphics-cards/compare/. Odkazy vedou na kategorie karet v e-shopech Alza.cz a Datart.cz; slouží jen jako ukázka, nejde o spolupráci ani reklamu.

Jde o školní nekomerční projekt, nejde o oficiální materiál společnosti NVIDIA. Symbol Paprsek, barevná paleta a grafické prvky jsou vlastní návrh studenta, název NVIDIA je v logu vysázen písmem Space Grotesk (nejde o oficiální logotyp NVIDIA). NVIDIA, GeForce a RTX jsou ochranné známky společnosti NVIDIA Corporation.

# Použité technologie

- HTML5 (sémantické značky `header`, `nav`, `main`, `section`, `article`, `figure`, `footer`)
- CSS3 (CSS proměnné, Flexbox, CSS Grid, media queries, přístup mobile-first, přechody a animace `@keyframes`)
- JavaScript bez knihoven (IntersectionObserver, Web Animations API)
- Písma Space Grotesk, Inter a JetBrains Mono uložená ve složce `fonts` (WOFF2, licence SIL OFL, zdroj Fontsource)
- Grafika: SVG (symbol a varianty loga – vlastní návrh), JPG (6 ilustrací vygenerovaných v Google Stitch)
- Hosting: GitHub Pages

# Popis JavaScriptové funkce

Soubor: `js/script.js`, načtený na konci `<body>` každé stránky. Skript je jeden pro všechny stránky; každá část nejdřív ověří, že její prvek na stránce existuje.

1. **Poradce výběru třídy karty (hlavní funkční prvek)** – formulář `#advisor-form` na stránce `poradce.html`. Po odeslání funkce zablokuje načtení stránky (`preventDefault`), zkontroluje, že jsou vybrány obě možnosti, sečte body za rozlišení (0–2) a styl hraní (0–2) a podle součtu vybere jednu ze čtyř tříd karet. Výsledek vypíše do `#advisor-result` (třída, popis, doporučené technologie, cílový profil, aktuální modely a odkaz do e-shopu) a doporučenou kartu zvýrazní v katalogu (`has-result`, `is-recommended`, atribut `data-level`).
2. **Záložky technologií** – kliknutí nebo šipky na klávesnici přepínají panely `.tab-panel` (atribut `hidden`, třída `is-active`); nový panel se zobrazí s animací.
3. **Mobilní menu** – tlačítko `.menu-toggle` přepíná třídu `is-open`; zavírá se i klávesou Escape nebo po kliknutí na odkaz.
4. **Ověření e-mailu** – formulář newsletteru kontroluje tvar e-mailu regulárním výrazem a zobrazí zprávu (nic se neodesílá).
5. **Posuvník před/po** – `input type="range"` nastavuje CSS proměnnou `--pos`, podle které se ořezává obrázek ulice bez Ray Tracingu, a přepisuje štítek „POSUN: xx %“.
6. **Animace při posunu** – `IntersectionObserver` přidá prvkům `.reveal` třídu `is-visible`, CSS je plynule zobrazí.
7. **Plynulé rozbalení FAQ** – metoda `animate()` animuje výšku odpovědi v prvku `<details>`.
8. **Detail herní scény** – tlačítko `.detail-toggle` přepíná `aria-expanded` a třídu `is-open`, CSS detail rozbalí.

Uživatelům, kteří mají v systému vypnuté animace (`prefers-reduced-motion`), se animace nezobrazí.

# Popis struktury složek

```
nvidia-web/
├── index.html          01 SEE – úvod a rozcestník
├── technologie.html    02 THINK
├── hry.html            03 THINK
├── poradce.html        04 DO
├── podpora.html        05 CARE
├── css/
│   └── style.css
├── js/
│   └── script.js
├── fonts/              písma WOFF2 + licence (SIL OFL)
├── img/
│   ├── logo.svg + 4 varianty     symbol Paprsek
│   ├── logo-horizontalni*.svg    symbol + název NVIDIA vedle sebe
│   ├── logo-vertikalni*.svg      symbol + název NVIDIA pod sebou
│   ├── stitch-*.jpg              6 ilustrací z Google Stitch
│   ├── hero-bg.png               snímek úvodní sekce (pro dokumentaci)
│   └── mockup.png                náhled webu na monitoru a mobilu
└── README.md
```

# Postup publikování webu

Web je publikován přes službu GitHub Pages z veřejného repozitáře:

1. Na GitHubu jsem vytvořil repozitář `PVA_MATURITN-_PR-CE`.
2. Do kořene repozitáře jsem nahrál obsah složky `nvidia-web` (všech pět HTML stránek, složky `css`, `js`, `img`, `fonts` a `README.md`) se zachováním struktury.
3. V repozitáři jsem otevřel Settings → Pages a v části Build and deployment zvolil zdroj „Deploy from a branch“, větev `main` a složku `/ (root)`.
4. Po uložení GitHub web automaticky sestavil a zveřejnil. Každá další změna nahraná do větve `main` se na webu projeví během několika minut.
5. Na zveřejněné adrese jsem ověřil načtení všech stránek, stylů, písem a obrázků, funkčnost JavaScriptu, odkazy v navigaci a zobrazení na mobilu.

GitHub Pages rozlišuje velikost písmen v názvech souborů, proto jsou všechny soubory pojmenované malými písmeny a bez diakritiky.

# Odkaz na publikovanou verzi

Web: https://borekfranek.github.io/PVA_MATURITN-_PR-CE/

Zdrojový kód: https://github.com/borekfranek/PVA_MATURITN-_PR-CE


## Novinky ve verzi 5.3 a 5.4

- **Banner kapitoly SEE (index.html, sekce Čtyři kapitoly):** ilustrace karty z webu (Google Stitch, zvětšená do `img/banner-stitch-gpu.jpg`), světelný průlet a pulzující záře v CSS, paralaxa obrázku za myší, odpočet čísel a trasa kapitol 02–05, jejíž čára se vyplní při zobrazení (části 10 a 11 ve `js/script.js`).
- **Banner kapitoly DO (poradce.html, u katalogu tříd):** žebříček tříd xx60–xx90. Výška sloupce = průměrný herní výkon modelů v třídě, výpočet se vypíše po kliknutí a třída se zvýrazní v katalogu (část 12).
- **Graf herního výkonu a akcelerace (poradce.html):** přepínač Nativně / S DLSS 4, detail karty s výpočtem (výkon × 4,3, poměr vůči RTX 5060), porovnání dvou karet v procentech a pás snímků vykreslených a dopočítaných AI (část 9).
- **Tabulka specifikací:** nový sloupec Herní výkon s animovaným mini grafem.
- **Poradce:** výsledek ukazuje výpočet bodů (rozlišení + styl = body) a ukazatel bodů.
- **Dynamika celého webu:** ukazatel posunu stránky, vlnka po kliknutí, odlesk a záře tlačítek, zvednutí karet a delší rohové značky při najetí, zvýraznění řádků tabulky, jemně se posouvající mřížka pozadí (část 13). Při vypnutých animacích v systému se efekty nezobrazí.
- Zdroje dat: relativní herní výkon – TechPowerUp, GPU Database (https://www.techpowerup.com/gpu-specs/geforce-rtx-5090.c4216); průměrný násobek 4,3× pro DLSS 4 s Multi Frame Generation – NVIDIA (https://www.nvidia.com/en-us/geforce/news/dlss-4-multi-frame-gen-enlisted-darktide-and-more-games/). Hodnoty s DLSS 4 jsou odhad, ne měření.
