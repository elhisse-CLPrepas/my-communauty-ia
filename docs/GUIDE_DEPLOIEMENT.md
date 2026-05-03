# Guide de déploiement

## Test local sur le port 8080

Méthode la plus simple sous Windows :

1. Double-cliquer sur `start-localhost-8080.bat`
2. Garder la fenêtre ouverte
3. Ouvrir :

```text
http://127.0.0.1:8080/
```

Depuis PowerShell :

```powershell
cd C:\DEV\CLPrepas\my-communaute-ia
C:\xampp\php\php.exe -S 127.0.0.1:8080 -t .
```

Ouvrir ensuite :

```text
http://127.0.0.1:8080/
```

Le terminal doit rester ouvert pendant le test local.

## Publication cPanel

Uploader tout le contenu de ce dossier dans :

```text
/public_html/my-communaute-ia/
```

URL finale :

```text
https://clprepas.com/my-communaute-ia/
```

## Vérification

- la page s'ouvre sans erreur
- le logo s affiche
- le bouton WhatsApp ouvre le groupe
- le formulaire prépare un message WhatsApp
- la page est lisible sur mobile
- `assets/img/og-image.jpg` existe
