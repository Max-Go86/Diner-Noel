# Diner-Noel

Burgers, crêpes salées et crêpes sucrées à commander depuis son téléphone, en français et en néerlandais, pour le dîner de Noël (16 personnes).

- `index.html` : l'atelier des invités. Ils composent, envoient au chef et suivent leur commande.
- `chef.html` : l'écran du chef, protégé par un code. Le code n'est pas dans ce dépôt, qui est public.
- `menu.js` : ingrédients, dessins et accès à la base, partagés par les deux pages
- `courses.html` : la liste de courses à cocher (`courses-sw.js` la garde disponible hors ligne)
- `table.html` et `table.pdf` : le dépliant de table A4 en 3 volets, recto verso. Le PDF est à refaire si le menu change.
- `affiche.html` : l'affiche A4 avec le QR code, à imprimer
- Base de données : projet Supabase « diner-noel », schéma `prive`, structure visible dans ses migrations

## Mise en ligne

Sur GitHub : **Settings > Pages > Deploy from a branch**, choisir la branche et le dossier `/ (root)`, puis **Save**.
Adresse du menu : https://max-go86.github.io/Diner-Noel/ (c'est celle du QR code `qr.svg`).

## Modifier

Les ingrédients sont dans `menu.js`, entre les repères « À MODIFIER ICI » et « Fin de la partie à modifier ».
Chaque texte y est écrit en `[français, néerlandais]`.
Les courses sont dans la variable `COURSES` de `courses.html`.
