# site-iasi

- **Creat:** 2026-12-11
- **Status:** activ
- **Scop:** Site web static cu tema „Iași – orașul celor șapte coline”, realizat în Visual Studio Code.

## Structură
- `src/` - site-ul: `index.html`, `coline.html`, `obiective.html`, `istorie.html`, `css/style.css`, `js/main.js`
- `tests/` - verificări automate (structură pagini, link-uri, cele 7 coline)
- `.vscode/` - setări VS Code + extensii recomandate (Live Server, Prettier)
- `docs/` - specificații, notițe, decizii
- `output/` - fișiere generate

## Cum se deschide în VS Code
1. `code E:\CLAUDE\projects\site-iasi`
2. Instalează extensiile recomandate (VS Code le propune automat).
3. Click dreapta pe `src/index.html` → **Open with Live Server** (sau butonul „Go Live” din bara de jos) → http://127.0.0.1:5500
   Alternativ: deschide direct `src/index.html` în browser.

## Teste
`npm test`

## Next steps
- [ ] Fotografii reale (cu drepturi de folosire) în `src/img/`
- [ ] Hartă cu colinele
- [ ] Verificare finală a datelor istorice
