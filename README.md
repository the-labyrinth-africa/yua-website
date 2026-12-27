# Site de présentation de Yua

Site public de Yua (Next.js 16, Tailwind 4), en français et en anglais selon la langue du navigateur : accueil, sécurité, tutoriels vidéo, centre d'aide, à propos & contact, CGU
(`/terms`), politique de confidentialité (`/privacy`) et mentions légales (`/mentions-legales`).

```bash
npm install
npm run dev   # http://localhost:3001
```

La page Tutoriels lit la liste de l'API Yua (`YUA_API_BASE_URL`, voir `.env.example`) ; sans serveur joignable, elle
l'annonce simplement. Conventions et détails : `CLAUDE.md`.
