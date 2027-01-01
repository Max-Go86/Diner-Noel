# Diner-Noel

Menus burgers et crêpes salées à scanner pour le dîner de Noël (16 personnes). Site statique, sans installation.

- `index.html` : les deux menus (`#burgers` et `#crepes`), la composition libre et le ticket à montrer au chef
- `courses.html` : la liste de courses à cocher
- `affiche.html` : l'affiche A4 avec le QR code, à imprimer

## Mise en ligne

Sur GitHub : **Settings > Pages > Deploy from a branch**, choisir la branche et le dossier `/ (root)`, puis **Save**.
Adresse du menu : https://max-go86.github.io/Diner-Noel/ (c'est celle du QR code `qr.svg`).

## Modifier

Les recettes et ingrédients sont dans `index.html`, entre les repères « À MODIFIER ICI » et « Fin de la partie à modifier ».
Les courses sont dans la variable `COURSES` de `courses.html`.
