# 🏨 HOTELBOOKING - Système de Réservation d'Hôtels

## 📌 Présentation

**HOTELBOOKING** est une plateforme web full-stack de réservation d’hôtels permettant aux clients de rechercher, consulter et réserver des chambres, tout en offrant aux personnels d’hôtel et aux modérateurs (administrateurs) des outils de gestion complets.

Le projet a été développé dans le cadre du dispositif PASSE de ma formation de Développeur Web et Web Mobile (dispositif permettant aux stagiaires sans stage en entreprise de réaliser un projet concret).

---

## 🎯 Objectifs

- Permettre aux clients de rechercher et réserver des chambres d’hôtel facilement
- Offrir aux personnels d’hôtel une interface pour gérer leurs établissements et chambres
- Permettre aux modérateurs de valider les hôtels, modérer les avis et gérer les comptes utilisateurs
- Assurer une expérience utilisateur fluide, moderne et responsive

---

## 👥 Acteurs / Rôles

| Rôle | Description |
| :--- | :--- |
| **Visiteur** | Consulte les hôtels sans connexion |
| **Client** | Recherche, réserve, laisse des avis et consulte ses réservations/factures |
| **Personnel** | Gère ses hôtels, ses chambres et leurs photos |
| **Modérateur** | Valide les hôtels, gère les utilisateurs (rôles, suspension/réactivation) et modère les avis |

---

## 🚀 Fonctionnalités principales

### Côté Client / Visiteur
- Recherche d’hôtels (ville, dates, prix max)
- Catalogue d’hôtels avec notes et avis
- Fiche détail hôtel + liste des chambres et disponibilités (gestion des chevauchements de dates et état `Libre` / `Occupée`)
- Réservation de chambres
- Consultation de ses réservations et factures
- Dépôt d’avis

### Côté Personnel d’hôtel
- Dashboard Personnel
- Création et gestion des hôtels
- Gestion des chambres (ajout, modification, disponibilité)
- Upload de photos

### Côté Modérateur / Admin
- Validation et refus des hôtels mis en ligne
- Gestion des utilisateurs (changement de rôle, suspension / réactivation de compte)
- Modération des avis

### Authentification et sécurité
- Inscription / Connexion avec JWT
- Gestion des rôles et blocage de connexion pour les comptes suspendus

---

## 🛠️ Technologies utilisées

| Couche | Technologies |
| :--- | :--- |
| **Frontend** | React.js (Vite), CSS |
| **Backend** | Node.js, Express.js, Mongoose |
| **Base de données** | MongoDB |
| **Authentification** | JWT |
| **Upload d’images** | Multer |
| **Paiement** | Stripe (simulation) |
| **Déploiement** | Render |

---

## 📁 Structure du projet

### 🟢 Backend (Node.js)
```bash
node_systeme_reservation_hotels/
├── config/
│   └── cloudinary.js
├── controllers/
│   ├── chambre.controller.js
│   ├── chambrephoto.controller.js
│   ├── hotel.controller.js
│   ├── payment.controller.js
│   ├── photo.controller.js
│   ├── reservation.controller.js
│   └── user.controller.js
├── db/
│   └── db.js
├── factures/
├── middlewares/
│   ├── authMiddleware.js
│   ├── multer.js
│   ├── rolesMiddleware.js
│   └── uploadMiddleware.js
├── models/
│   ├── avis.model.js
│   ├── chambre.model.js
│   ├── chambrePhoto.model.js
│   ├── hotel.model.js
│   ├── photo.model.js
│   ├── reservation.model.js
│   └── user.model.js
├── routes/
│   ├── avis.route.js
│   ├── chambre.route.js
│   ├── chambrephoto.route.js
│   ├── hotel.route.js
│   ├── photo.route.js
│   ├── reservation.route.js
│   └── user.route.js
├── uploads/
│   ├── chambres/
│   └── hotels/
├── utils/
│   └── syncChambreEtat.js
├── validations/
│   ├── chambre.validation.js
│   ├── chambrephoto.validation.js
│   ├── hotel.validation.js
│   ├── photo.validation.js
│   ├── reservation.validation.js
│   └── user.validation.js
├── .env
├── .gitignore
├── package-lock.json
├── package.json
├── server.js
└── testStripe.js

```

### 🔵 Frontend (React)
```bash
react_systeme_reservation_hotels/
├── public/
│   ├── images/
│   ├── _redirects
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── Footer.css
│   │   ├── Footer.jsx
│   │   ├── Header.css
│   │   └── Header.jsx
│   ├── pages/
│   │   ├── Accueil.css
│   │   ├── Accueil.jsx
│   │   ├── DashboardAdmin.jsx
│   │   ├── DashboardAdmin.module.css
│   │   ├── DashboardClient.jsx
│   │   ├── DashboardClient.module.css
│   │   ├── DashboardPersonnel.jsx
│   │   ├── DashboardPersonnel.module.css
│   │   ├── HotelDetail.jsx
│   │   ├── HotelDetail.module.css
│   │   ├── HotelList.css
│   │   ├── HotelList.jsx
│   │   ├── LoginRegister.css
│   │   ├── LoginRegister.jsx
│   │   ├── MesFactures.css
│   │   ├── MesFactures.jsx
│   │   ├── MesReservations.css
│   │   ├── MesReservations.jsx
│   │   ├── Paiement.css
│   │   ├── Paiement.jsx
│   │   ├── PaiementSuccess.jsx
│   │   ├── PhotosChambres.css
│   │   ├── PhotosChambres.jsx
│   │   ├── PhotosHotels.css
│   │   ├── PhotosHotels.jsx
│   │   ├── Reservation.css
│   │   └── Reservation.jsx
│   ├── utils/
│   │   ├── auth.jsx
│   │   └── axiosConfig.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── index.jsx
│   └── main.jsx
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js

```

## 📷 Captures d'écran

### 🏠 Page d'accueil
![Accueil](public/images/Accueil_booking.png)

### 📋 Catalogue des hôtels
![Catalogue](public/images/Catalogue_booking.png)

### 🛏️ Fiche détail hôtel + chambres
![Detail Hotel](public/images/Detail_hotel_booking.png)

### 🔐 Inscription / Connexion
![Inscription Connexion](public/images/Inscription-connexion_booking.png)

### 🛡️ Dashboard Modérateur
![Dashboard Moderateur](public/images/Dashboard_moderateur-booking.png)

### 🏨 Dashboard Personnel
![Dashboard Personnel](public/images/Dashboard-personnel-booking.png)

### 👤 Dashboard client
![Dashboard Client](public/images/Dashboard-client_booking.png)

---

## 💻 Installation et Lancement

### 1. Cloner les projets

```bash
# Frontend
git clone https://github.com/ALIYOU65/react_systeme_reservation_hotels.git

# Backend
git clone https://github.com/ALIYOU65/node_systeme_reservation_hotels.git
```

### 2. Backend

```bash
cd node_systeme_reservation_hotels
npm install
```
Créer un fichier `.env` :

```env
MONGO_URI=...
JWT_SECRET=...
STRIPE_SECRET_KEY=...
```

Puis lancer le serveur :

```bash
npm run dev
```

### 3. Frontend

```bash
cd react_systeme_reservation_hotels
npm install
npm run dev
```
---

## 🌐 Déploiement

Le projet est déployé sur Render avec une base de données MongoDB.

---

## 📈 Améliorations prévues

- Paiement Stripe en production
- Notifications par email
- Filtres de recherche plus avancés
- Tableau de bord statistiques
- Version mobile optimisée

---

## 👨‍💻 Auteur

**KOUOTOU ALIYOU**  
Développeur Full Stack Web & Mobile

📧 ali3bakar@gmail.com


🔗 [GitHub](https://github.com/ALIYOU65)