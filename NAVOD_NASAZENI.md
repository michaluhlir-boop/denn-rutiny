# Nasazení aplikace bez Azure

Nejjednodušší cesta bez platební karty je GitHub Pages. Aplikace je statická PWA, takže nepotřebuje server ani databázi.

## Varianta 1: GitHub Pages

1. Vytvoř účet na https://github.com, pokud ho ještě nemáš.
2. Vytvoř nový repozitář, například `denni-rutiny`.
3. Nahraj do něj tyto soubory:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `manifest.webmanifest`
   - `sw.js`
   - `icon.svg`
4. V repozitáři otevři `Settings`.
5. V levém menu otevři `Pages`.
6. V části `Build and deployment` nastav:
   - `Source`: `Deploy from a branch`
   - `Branch`: `main`
   - složka: `/root`
7. Ulož nastavení.
8. GitHub ukáže adresu ve tvaru `https://tvoje-jmeno.github.io/denni-rutiny/`.

Na mobilu otevři tuto adresu a v menu prohlížeče zvol `Přidat na plochu` nebo `Instalovat aplikaci`.

## Varianta 2: Netlify Drop

1. Otevři https://app.netlify.com/drop.
2. Přetáhni celou složku aplikace do stránky.
3. Netlify vytvoří veřejnou HTTPS adresu.
4. Na mobilu otevři adresu a přidej aplikaci na plochu.

Netlify je velmi rychlé na první pokus, GitHub Pages je lepší dlouhodobě, protože se dá snadněji aktualizovat.

## Co OneDrive

OneDrive je dobrý pro zálohu souborů aplikace a později pro synchronizaci dat. Není ale ideální jako veřejný HTTPS hosting pro instalovatelnou PWA.
