# Context proiect: site-iasi

Regulile generale din `E:\CLAUDE\CLAUDE.md` se aplică și aici.

## Despre proiect
- Scop: site web static „Iași – orașul celor șapte coline” (4 pagini: Acasă, Coline, Obiective, Istorie).
- Tehnologii: HTML, CSS, JavaScript vanilla, fără dependențe sau resurse externe; editat în VS Code.

## Comenzi
- Rulare: VS Code + Live Server (root `/src`, port 5500) sau `src/index.html` direct în browser
- Teste: `npm test`

## Convenții specifice
- Conținutul site-ului în limba română; cod, comentarii și nume în engleză.
- Header/footer sunt copiate în fiecare pagină: la modificări, actualizează toate cele 4.
- Colinele (id-uri): copou, breazu, sorogari, repedea, bucium, galata, cetatuia – panorama din `index.html` și secțiunile din `coline.html` trebuie să rămână sincronizate (verificat de teste).
- Fișierele generate merg în `output/` din acest proiect.
