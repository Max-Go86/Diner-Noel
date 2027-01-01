# Diner-Noel

Menus burgers, crêpes salées et crêpes sucrées à scanner, en français et en néerlandais, pour le dîner de Noël (16 personnes). Site statique, sans installation.

- `index.html` : l'atelier pour composer son burger (`#burgers`), sa crêpe salée (`#crepes`) ou sucrée (`#sucrees`), et le ticket à montrer au chef
- `courses.html` : la liste de courses à cocher
- `affiche.html` : l'affiche A4 avec le QR code, à imprimer

## Mise en ligne

Sur GitHub : **Settings > Pages > Deploy from a branch**, choisir la branche et le dossier `/ (root)`, puis **Save**.
Adresse du menu : https://max-go86.github.io/Diner-Noel/ (c'est celle du QR code `qr.svg`).

## Modifier

Les ingrédients sont dans `index.html`, entre les repères « À MODIFIER ICI » et « Fin de la partie à modifier ».
Chaque texte y est écrit en `[français, néerlandais]`.
Les courses sont dans la variable `COURSES` de `courses.html`.
