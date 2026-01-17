
import React from 'react';
import { Tournament, FAQItem } from './types';

export const TOURNAMENTS: Tournament[] = [
  {
    id: 1,
    title: "OpenFront Championship 2026",
    type: "elimination",
    game: "OpenFront Pro",
    winner: "En attente",
    date: "8 Janv 2026",
    location: "Lille, France",
    next: "Basile vs Gaspard",
    participants: 8,
    status: "en-attente",
    iframeUrl: "https://challonge.com/fr/4tnu9k5t/module",
    tournamentUrl: "https://challonge.com/fr/4tnu9k5t",
    image: "https://picsum.photos/seed/tournament1/800/400",
    participantsList: [
      { id: "1", name: "Victor", rank: "Master", country: "FR", score: "0 pts" },
      { id: "2", name: "Gaspard", rank: "Diamond", country: "FR", score: "0 pts" },
      { id: "3", name: "Roméo", rank: "Team Alpha", country: "AL", score: "0 pts" },
      { id: "4", name: "Kylian", rank: "Platinum", country: "FR", score: "0 pts" },
      { id: "5", name: "Basile", rank: "Silver", country: "FR", score: "0 pts" },
      { id: "6", name: "Esteban", rank: "Gold", country: "FR", score: "0 pts" },
    ],
    description: "Le tournoi phare de la saison. Huit des meilleurs joueurs s'affrontent pour le titre suprême de l'OpenFront Championship. Stratégie, réflexes et sang-froid seront de mise."
  },
  {
    id: 2,
    title: "Chess Master Duel",
    type: "elimination",
    game: "Échecs Classiques",
    winner: "En cours",
    date: "15 Fév 2026",
    location: "Lille, France",
    next: "Gaspard vs Roméo",
    participants: 2,
    status: "ongoing",
    iframeUrl: "https://challonge.com/fr/5d9ju0gj/module",
    tournamentUrl: "https://challonge.com/fr/5d9ju0gj",
    image: "https://picsum.photos/seed/tournament2/800/400",
    participantsList: [
      { id: "2", name: "Gaspard", rank: "2100 ELO", country: "FR", score: "1 pt" },
      { id: "1", name: "Roméo", rank: "2250 ELO", country: "AL", score: "2 pts" },
    ],
    description: "Un duel intellectuel au sommet entre deux rivaux historiques. Qui de Gaspard ou Roméo prendra l'ascendant lors de cette confrontation en format BO5 ?"
  },
  {
    id: 3,
    title: "Léonard Championnat",
    type: "swiss",
    game: "Échecs Rapides",
    winner: "Roméo",
    date: "21 Déc 2025",
    location: "Online",
    next: "Terminé",
    participants: 3,
    status: "completed",
    iframeUrl: "https://challonge.com/fr/j2hqh7if/module",
    tournamentUrl: "https://challonge.com/fr/j2hqh7if",
    image: "https://picsum.photos/seed/tournament3/800/400",
    participantsList: [
      { id: "1", name: "Roméo", rank: "Team Alpha", country: "AL", score: "22 pts" },
      { id: "2", name: "Selim", rank: "Team Paris", country: "PA", score: "3 pts" },
      { id: "3", name: "Cedric", rank: "Team Paris", country: "PA", score: "3 pts" },
    ],
    description: "Format Suisse intense. Roméo a dominé la compétition avec une régularité impressionnante face aux talents parisiens Selim et Cédric."
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Comment naviguer dans les tournois ?",
    answer: "Utilisez la barre de navigation supérieure pour filtrer les tournois par type (Swiss, Élimination, etc.). Les cartes affichent en temps réel le statut de chaque événement.",
    icon: "fa-search"
  },
  {
    question: "Comment voir les détails d'un match ?",
    answer: "Cliquez sur la carte d'un tournoi pour ouvrir l'interface interactive. Vous pourrez y consulter l'arbre Challonge, les participants et les statistiques.",
    icon: "fa-info-circle"
  },
  {
    question: "Comment contacter l'organisateur ?",
    answer: "Rendez-vous dans la section 'Contact' pour envoyer un message direct ou via nos réseaux sociaux Discord et Twitter.",
    icon: "fa-envelope"
  }
];
