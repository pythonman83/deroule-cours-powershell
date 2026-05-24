# 📋 Déroulé Pédagogique · PowerShell Intermédiaire TSSR

> Page web interactive de suivi de formation — **MODE 83 · Draguignan (Var)**
> Formation TSSR — Technicien Supérieur Systèmes et Réseaux

---

## 📌 Présentation

Page web pédagogique interactive servant de **déroulé de cours** pour le module **PowerShell Intermédiaire** 
du Titre Professionnel TSSR dispensé au centre de formation **MODE 83** à Draguignan.

La page permet au formateur et aux stagiaires de **suivre en temps réel** l'avancement 
de la formation sur 4 journées complètes, en cochant chaque activité au fil du déroulement du cours. 
L'état de progression est automatiquement sauvegardé dans le navigateur.

| Champ | Valeur |
|---|---|
| **Formation** | PowerShell Intermédiaire — Titre Professionnel TSSR |
| **Centre** | MODE 83 · Draguignan (83) |
| **Formateur** | Jean-Claude Lugo |
| **Dates** | Lundis 8, 15, 22 et 29 Juin |
| **Horaires** | 8h45 – 16h30 |
| **Activités** | 64 activités réparties sur 4 journées |
| **Modules** | 9 modules + 8 exercices + 1 projet intégré |

---

## 🗂️ Structure du projet

```
A-deroule-cours/
├── index.html                  # Page principale (93 KB)
├── favicon-32x32.png           # Favicon 32×32
├── css/
│   └── styles.css              # Feuille de styles complète (39 KB)
├── js/
│   └── script.js               # Logique interactive JavaScript (16 KB)
├── images/
│   ├── favicon-32x32.png
│   ├── favicon-192x192.png
│   ├── favicon-400x400.webp    # Image hero + favicon WebP
│   ├── favicon.png
│   └── apple-touch-icon.png    # Icône iOS 180×180
└── ressources/                 # Fichiers de travail (non déployés)
    ├── demande.txt             # Cahier des charges initial
    ├── contenu.txt             # Synthèse du contenu
    ├── code-image-hero.txt     # Code source de la section hero
    ├── date-et-heure.txt       # Composant horloge temps réel
    ├── meteo-geolocalise.txt   # Composant météo géolocalisé
    ├── affichage-année-actuelle.txt
    └── contenu.txt
```

---

## 🚀 Mise en œuvre

### Déploiement local

Aucune installation requise. Il suffit d'ouvrir `index.html` dans un navigateur moderne.

> **Note** : Le widget météo nécessite une connexion internet pour interroger l'API OpenWeatherMap. 
La géolocalisation doit être autorisée dans le navigateur 
(ou une géolocalisation par IP est utilisée automatiquement en fallback).

### Déploiement web

Copier l'ensemble du dossier `A-deroule-cours/` sur tout hébergement web statique 
(serveur Apache, Nginx, GitHub Pages, Netlify, etc.). 
Aucun back-end ni base de données n'est requis.

### Compatibilité navigateurs

| Navigateur | Support |
|---|---|
| Chrome / Edge ≥ 90 | ✅ Complet |
| Firefox ≥ 88 | ✅ Complet |
| Safari ≥ 14 | ✅ Complet |
| Internet Explorer | ❌ Non supporté |

---

## 🧰 Technologies utilisées

| Technologie | Version | Rôle |
|---|---|---|
| **HTML5** | — | Structure sémantique avec rôles ARIA complets |
| **CSS3** | — | Thèmes, animations, responsive, print |
| **JavaScript** | ES2020 | Interactivité, persistance, météo, horloge |
| **Bootstrap** | 5.3.0 | Grille responsive, navbar, utilitaires |
| **Bootstrap Icons** | 1.11.1 | Icônes SVG |
| **Google Fonts** | — | Playfair Display · Montserrat · JetBrains Mono |
| **OpenWeatherMap API** | v2.5 | Météo temps réel géolocalisée |
| **ipapi.co** | — | Géolocalisation par IP (fallback) |

Toutes les dépendances externes sont chargées via CDN. **Aucun framework JavaScript** (Vue, React, Angular…) n'est utilisé.

---

## ✨ Fonctionnalités

### Suivi de progression

- **64 activités cochables** réparties sur 4 journées
- Clic sur une activité → coche/décoche avec animation visuelle (vert + texte barré)
- **Barre de progression globale** mise à jour en temps réel (pourcentage + compteur)
- **Compteur par journée** affiché dans l'en-tête de chaque section
- **Compteur dans la navbar** (`X / 64 réalisé(s)`) visible en permanence

### Gestion par journée

- Bouton **« Tout cocher »** : marque toutes les activités d'une journée comme réalisées
- Bouton **« Réinitialiser »** : décoche toutes les activités d'une journée (avec confirmation)

### Persistance

- Sauvegarde automatique dans le **`localStorage`** du navigateur
- L'état est restauré à chaque rechargement de la page
- Clé de stockage : `dp-tasks-v1`

### Widgets en temps réel

- **Horloge** : date complète (jour, mois, année) et heure au format `HH:MM:SS`, mise à jour chaque seconde
- **Météo géolocalisée** : température, ville, emoji météo, ressenti et humidité en info-bulle
  - Source principale : géolocalisation du navigateur (`navigator.geolocation`)
  - Fallback silencieux : géolocalisation par adresse IP via `ipapi.co`
  - API : OpenWeatherMap (rafraîchissement toutes les 10 minutes)

### Expérience utilisateur

- **Toast de confirmation** à chaque clic sur une activité
- **Barre de lecture** (scroll progress) en haut de page
- **Bouton « Retour en haut »** visible après défilement
- **Mode sombre / clair** commutable, mémorisé dans `localStorage` (clé : `dp-theme`)
- **Animations d'entrée** sur les sections (fade-in au défilement)

### Accessibilité & navigation

- **Skip link** en début de page (`Aller au contenu principal`)
- Navigation au clavier : toutes les activités sont activables avec `Entrée` ou `Espace`
- `role="checkbox"` + `aria-checked` sur chaque activité
- `aria-live` sur les compteurs de progression (annonce aux lecteurs d'écran)
- Rôles ARIA complets : `banner`, `navigation`, `main`, `region`, `contentinfo`
- **CSS d'impression** inclus (optimisé pour impression papier)

---

## 📅 Contenu pédagogique

### Répartition des 4 journées

#### Jour 1 — Lundi 8 Juin
> Introduction · Fondamentaux · Système de fichiers · Réseau

| Créneau | Contenu |
|---|---|
| 8h45 – 10h30 | Module 01 — Accueil & objectifs · Module 02 — Pipeline avancé (ForEach-Object, Where-Object, PSCustomObject, Format-Table) |
| 10h45 – 12h00 | Module 03 — Gestion fichiers/dossiers, journaux d'événements Windows, automatisation système |
| 13h00 – 14h30 | Module 04 — Diagnostic réseau avancé (Test-Connection, Get-NetAdapter, Test-NetConnection) |
| 14h40 – 15h30 | TP intégré Jour 1 — Inventaire système combiné |
| 15h40 – 16h30 | Quiz de consolidation · Bilan Jour 1 |

#### Jour 2 — Lundi 15 Juin
> Fonctions · Gestion d'erreurs · Cas concrets métier TSSR · Exercices 1 à 4

| Créneau | Contenu |
|---|---|
| 8h45 – 10h30 | Rappel Jour 1 · Module 05 — Fonctions avancées (param, ValidateSet, Mandatory) · try/catch/finally |
| 10h45 – 12h00 | Module 06 — Cas métier TSSR : audit Windows, services critiques, Start-Job |
| 13h00 – 14h30 | Exercice 1 (processus gourmands) · Exercice 2 (inventaire disques) |
| 14h40 – 15h30 | Exercice 3 (test multi-ports) · Exercice 4 (extraction logs) |
| 15h40 – 16h30 | Bilan Jour 2 |

#### Jour 3 — Lundi 22 Juin
> Exercices 5 à 8 · Projet final — Analyse & développement

| Créneau | Contenu |
|---|---|
| 8h45 – 10h30 | Rappel Jour 2 · Exercice 5 (nettoyage fichiers temp) · Exercice 6 (rapport services) |
| 10h45 – 12h00 | Exercice 7 (onboarding utilisateur) · Exercice 8 (surveillance réseau multi-hôtes) |
| 13h00 – 16h30 | Module 08 — Lancement du projet `Admin-TSSR.ps1` · Développement des modules 1 à 4 du script |

#### Jour 4 — Lundi 29 Juin
> Finalisation projet · Ressources · Évaluation · Bilan de formation

| Créneau | Contenu |
|---|---|
| 8h45 – 10h30 | Finalisation du script `Admin-TSSR.ps1` · Tests et validation |
| 10h45 – 12h00 | Module 09 — Ressources, certifications, perspectives professionnelles |
| 13h00 – 14h30 | Évaluation formative — QCM et mise en situation |
| 14h40 – 15h30 | Révisions ouvertes & accompagnement individuel |
| 15h40 – 16h30 | Clôture · Bilan final · Remise des attestations |

### Horaires des pauses (identiques chaque jour)

| Pause | Horaire | Durée |
|---|---|---|
| ☕ Café | 10h30 – 10h45 | 15 min |
| 🍽️ Déjeuner | 12h00 – 13h00 | 1h |
| 🔄 Courte | 14h30 – 14h40 | 10 min |
| 🔄 Courte | 15h30 – 15h40 | 10 min |

### Types d'activités

| Badge | Couleur | Signification |
|---|---|---|
| 📘 **Théorie** | Bleu | Apport de connaissances |
| 🖥️ **Démo** | Jaune | Démonstration formateur |
| 💻 **TP** | Vert | Travaux pratiques stagiaires |
| 🔴 **Projet** | Rouge | Projet intégré `Admin-TSSR.ps1` |
| 🟣 **Éval** | Violet | Évaluation / Bilan |

---

## ♿ Accessibilité

La page est conçue pour satisfaire les critères **WCAG 2.1 niveau AA** et dépasser les exigences minimales.

- Taille de police minimale : **1.1rem** sur l'ensemble de la page
- Contraste renforcé en mode clair : texte `#111827` sur fond blanc
- Contraste validé en mode sombre : fond `#2a3260` avec textes clairs
- Tous les éléments interactifs sont accessibles au clavier
- Icônes décoratives masquées avec `aria-hidden="true"`
- Compteurs de progression annoncés avec `aria-live="polite"`

---

## 🎯 Objectifs Lighthouse

| Catégorie | Cible |
|---|---|
| ⚡ Performance | 100 |
| ♿ Accessibilité | 100 |
| ✅ Bonnes pratiques | 100 |
| 🔍 SEO | 100 |

---

## 🎨 Design

- **Thème sombre** par défaut (fond navy `#2a3260`, accents dorés)
- **Thème clair** disponible, contraste renforcé pour les malvoyants
- Choix du thème mémorisé entre les sessions
- Typographies : **Playfair Display** (titres) · **Montserrat** (corps) · **JetBrains Mono** (code)
- Design responsive : adapté mobile, tablette et desktop
- Effets visuels : glassmorphism, halo lumineux hero, particules animées, anneau rotatif

---

## 🔧 Personnalisation

### Modifier les dates de cours

Dans `index.html`, rechercher les occurrences de `8 Juin`, `15 Juin`, `22 Juin`, `29 Juin` 
et les remplacer par les nouvelles dates.

L'année s'affiche automatiquement grâce à :

```html
<script>document.write(new Date().getFullYear())</script>
```

### Ajouter ou supprimer une activité

Chaque activité suit ce modèle dans `index.html` :

```html
<li>
  <button class="task-item" role="checkbox" aria-checked="false"
          data-day="1" onclick="toggleTask(this)"
          aria-label="Description courte de l'activité">
    <span class="task-check" aria-hidden="true"><i class="bi bi-check-lg"></i></span>
    <span class="task-content">
      <span class="task-title">Titre de l'activité</span>
      <span class="task-desc">Description détaillée</span>
      <span class="task-tag tag-theory"><i class="bi bi-book"></i> Théorie</span>
    </span>
  </button>
</li>
```

L'attribut `data-day` doit correspondre au numéro de la journée (1, 2, 3 ou 4).

### Classes de badges disponibles

| Classe CSS | Rendu |
|---|---|
| `tag-theory` | 🔵 Théorie |
| `tag-demo` | 🟡 Démo |
| `tag-tp` | 🟢 TP |
| `tag-projet` | 🔴 Projet |
| `tag-eval` | 🟣 Éval |

### Modifier la clé API météo

Dans `js/script.js`, localiser la constante `API_KEY` et remplacer la valeur par votre propre clé OpenWeatherMap :

```javascript
const API_KEY = 'VOTRE_CLE_API_ICI';
```

Obtenir une clé gratuite sur [openweathermap.org](https://openweathermap.org/api).

### Réinitialiser complètement la progression

Ouvrir la console du navigateur (`F12`) et saisir :

```javascript
localStorage.removeItem('dp-tasks-v1');
location.reload();
```

---

## 📄 Licence

Ressource pédagogique interne — **MODE 83 · Draguignan**
Auteur : Jean-Claude Lugo · Formation TSSR
Usage réservé aux formations MODE 83.

---

*Dernière mise à jour : Juin 2026*
