# Business Corporate Investigations — website

Site de prezentare (o singură pagină, static) pentru serviciile de Risk Advisory & Strategic Investigations. Conținutul provine din documentul „Fila_antet_Servicii Oferite.docx".

## Tehnologie

HTML + CSS + JavaScript pur, fără framework și fără build step — GitHub Pages servește fișierele direct din repo. Nu există dependențe de întreținut.

```
index.html      — pagina (RO)
css/style.css   — stiluri
js/main.js      — meniu mobil, animații la scroll
assets/         — logo & favicon
.nojekyll       — dezactivează procesarea Jekyll pe GitHub Pages
```

## Rulare locală

```bash
python3 -m http.server 4173
# apoi deschideți http://localhost:4173
```

## Publicare pe GitHub Pages

1. Creați un repository pe GitHub (de ex. `bci-website`).
2. Publicați fișierele:
   ```bash
   git init
   git add .
   git commit -m "Site de prezentare"
   git remote add origin git@github.com:<utilizator>/bci-website.git
   git push -u origin main
   ```
3. În repo: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / root → Save**.
4. Site-ul va fi disponibil la `https://<utilizator>.github.io/bci-website/` în 1–2 minute.

Pentru un domeniu propriu (de ex. `www.exemplu.ro`), adăugați-l în **Settings → Pages → Custom domain** și configurați DNS-ul conform instrucțiunilor GitHub.

## De actualizat înainte de publicare

- **Datele de contact** din secțiunea Contact din `index.html` sunt momentan placeholder: `contact@example.com` și `+40 700 000 000`.
