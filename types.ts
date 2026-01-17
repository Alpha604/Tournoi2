
export type TournamentType = 'swiss' | 'elimination' | 'roundrobin' | 'all';
export type TournamentStatus = 'en-attente' | 'upcoming' | 'ongoing' | 'completed';

export interface Participant {
  id: string | number;
  name: string;
  rank: string;
  country: string;
  score: string;
}

export interface Tournament {
  id: number;
  title: string;
  type: TournamentType;
  game: string;
  winner: string;
  date: string;
  location: string;
  next: string;
  participants: number | string;
  status: TournamentStatus;
  iframeUrl: string;
  tournamentUrl: string;
  participantsList: Participant[];
  description: string;
  image?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  icon: string;
}
