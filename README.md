# Cloud_Acad

- `index.html` (racine) : le site prêt à être publié. Ne pas le modifier à la main.
- `source/` : le code du site.

## Mettre en ligne
Settings > Pages > Source : **Deploy from a branch**, branche **main**, dossier **/ (root)**.

## Modifier le site
    cd source
    npm ci
    npm run dev      # aperçu en direct
    npm run build    # régénère ../index.html

Puis : git add . && git commit -m "Mise à jour" && git push

Pour les aperçus de partage (image et adresse), compiler avec l'adresse du site :

    SITE_URL=https://UTILISATEUR.github.io/DEPOT npm run build
