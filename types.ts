export type ProfileId = 'sekerliKola' | 'ardagorsoyy';

export interface User {
  id: ProfileId;
  name: string;
  password?: string;
  passwordHint?: string;
  avatar: string;
  ticTacToeSymbol: '💖' | '⭐';
}

export interface Mood {
  id: string;
  emoji: string;
  label: string;
}

export interface MoodEntry {
  moodId: string;
  timestamp: number;
}

export interface Memory {
  id:string;
  title: string;
  description: string;
  date: string;
  emoji: string;
  photoBase64: string;
}

export interface SharedSong {
  title: string;
  artist: string;
  url: string;
  addedBy: ProfileId | null;
  liked: boolean;
}

export type TicTacToeSquare = ProfileId | null;

export interface TicTacToeState {
    board: TicTacToeSquare[];
    currentPlayer: ProfileId;
    winner: ProfileId | 'draw' | null;
    winningLine: number[] | null;
}

export type RockPaperScissorsMove = 'rock' | 'paper' | 'scissors' | null;

export interface RockPaperScissorsState {
    moves: Record<ProfileId, RockPaperScissorsMove>;
    winner: ProfileId | 'draw' | null;
}

export interface CoupleChallengeState {
    questionId: number;
    subject: ProfileId;
    correctAnswer: string | null;
    guess: string | null;
    result: 'correct' | 'incorrect' | null;
}

export interface ThisOrThatState {
    questionId: number;
    choices: Record<ProfileId, 'A' | 'B' | null>;
    result: 'match' | 'no_match' | null;
}


export interface SharedData {
  moods: Record<ProfileId, MoodEntry | null>;
  moodStreaks: Record<ProfileId, number>;
  coupleDailyStreak: number;
  longestCoupleStreak: number;
  points: number;
  missYou: Record<ProfileId, boolean>;
  sharedSong: SharedSong;
  memories: Memory[];
  ticTacToe: TicTacToeState;
  rockPaperScissors: RockPaperScissorsState;
  coupleChallenge: CoupleChallengeState;
  thisOrThat: ThisOrThatState;
}