Kouba Immo — Site React (Vite) prêt à déployer
------------------------------------------------
Contenu du ZIP:
- package.json
- index.html
- src/ (code React)
- public/logo.png

Déploiement recommandé: Vercel (gratuit) ou Netlify

Option A — Déployer sur Vercel (très simple)
1) Va sur https://vercel.com et crée un compte (Google/GitHub possible).
2) Clique sur "New Project" → "Import" → "Upload".
3) Glisse le dossier décompressé (ou le ZIP) et importe-le.
4) Vercel détectera automatiquement un projet Node/Vite. Clique sur "Deploy".
5) Après quelques instants ton site sera en ligne avec une URL du type https://koubaimmo-abc.vercel.app
Pour personnaliser le domaine: Dashboard Vercel → Settings → Domains.

Option B — Tester localement (facultatif)
1) Installer Node.js (version 18+ recommandé): https://nodejs.org
2) Décompresse le ZIP, ouvre un terminal dans le dossier.
3) Executer: npm install
4) Puis: npm run dev
5) Ouvre http://localhost:5173 dans ton navigateur.

Remarques:
- Le formulaire de contact est simulé (pas d'envoi d'email). Si tu veux un formulaire fonctionnel, je peux l'ajouter (SMTP, Formspree ou intégration Vercel Functions).
- Si tu veux modifier les textes (prix, descriptions), ouvre src/App.jsx et édite la liste "listings" ou les textes directement.

Besoin d'aide pas-à-pas?
Dis-moi et je te guide avec captures d'écran pour déployer sur Vercel en 5 minutes.
