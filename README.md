# My Communauté IA - Landing Page CLprepas

Landing page Bootstrap pour annoncer le groupe WhatsApp **My Communauté IA**.

## Objectif

- inviter les visiteurs à rejoindre le groupe WhatsApp
- permettre d'exprimer un besoin IA
- présenter les services possibles
- publier rapidement sur cPanel / Apache
- versionner le projet dans Git / GitHub

## URL cible

```text
https://clprepas.com/my-communaute-ia/
```

## Lien WhatsApp intégré

```text
https://chat.whatsapp.com/L900Zbek15j3tBtkJnpKaI
```

## Structure

```text
my-communaute-ia/
├── index.html
├── assets/css/style.css
├── assets/js/app.js
├── assets/img/logo-clprepas.png
├── assets/img/og-image.jpg
├── docs/GUIDE_DEPLOIEMENT.md
├── docs/CHECKLIST_TESTS.md
├── tests/test-form.html
├── .gitignore
├── .nojekyll
└── README.md
```

## Test local

Option la plus simple sous Windows : double-cliquer sur `start-localhost-8080.bat`, puis ouvrir :

```text
http://127.0.0.1:8080/
```

Garder la fenêtre ouverte pendant le test.

Option simple :

```powershell
cd C:\DEV\CLPrepas\my-communaute-ia
C:\xampp\php\php.exe -S 127.0.0.1:8080 -t .
```

Puis ouvrir :

```text
http://127.0.0.1:8080/
```

Garder le terminal ouvert pendant le test.

Alternative : ouvrir directement `index.html` dans le navigateur ou utiliser Live Server dans VS Code.

## Commandes Git

```bash
git init
git branch -M main
git add .
git commit -m "Initialise la landing page My Communauté IA"
git remote add origin https://github.com/VOTRE-USER/my-communaute-ia.git
git push -u origin main
```
