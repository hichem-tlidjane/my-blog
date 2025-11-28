import React from 'react'
import { NavLink } from "react-router-dom";
import "../components/Header.css";
// import Formulaire from '../components/Formulaire';
// import "../components/Formulaire.css"


function Service() {
  return (
    <>
  <div>
    <p tabIndex={0}>🔨 Nos services
- Rénovation intérieure : cuisine, salle de bain, chambres, salons
- Aménagement sur mesure : optimisation des espaces, création de rangements intelligents
- Travaux de finition : peinture, revêtements de sols et murs, menuiserie
- Modernisation énergétique : isolation, fenêtres, chauffage

🤝 Pourquoi nous choisir ? - Accompagnement personnalisé : un interlocuteur unique pour suivre votre projet - Transparence : devis détaillés et respect des délais - Qualité garantie : matériaux durables et finitions soignées - Créativité : des solutions innovantes pour chaque espace
</p>
  </div>
    </>
  )
}

export default Service;