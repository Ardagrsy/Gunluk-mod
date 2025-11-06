import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { SharedData, ProfileId, MoodEntry, Memory, SharedSong, User, RockPaperScissorsMove } from '../types';
import { isSameDay, isYesterday } from '../utils/dateUtils';
import { COUPLE_CHALLENGE_QUESTIONS, THIS_OR_THAT_QUESTIONS } from '../constants';

const LOCAL_STORAGE_KEY_DATA = 'couple-mood-app-data';
const LOCAL_STORAGE_KEY_PROFILES = 'couple-mood-app-profiles';

const getDayOfYear = (date: Date) => {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = (date.getTime() - start.getTime()) + ((start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000);
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
};

const initialData: SharedData = {
  moods: { sekerliKola: null, ardagorsoyy: null },
  moodStreaks: { sekerliKola: 0, ardagorsoyy: 0 },
  coupleDailyStreak: 0,
  longestCoupleStreak: 0,
  points: 0,
  missYou: { sekerliKola: false, ardagorsoyy: false },
  sharedSong: { title: '', artist: '', url: '', addedBy: null, liked: false },
  memories: [],
  ticTacToe: {
    board: Array(9).fill(null),
    currentPlayer: 'sekerliKola',
    winner: null,
    winningLine: null,
  },
  rockPaperScissors: {
    moves: { sekerliKola: null, ardagorsoyy: null },
    winner: null,
  },
  coupleChallenge: {
    questionId: 0,
    subject: 'sekerliKola',
    correctAnswer: null,
    guess: null,
    result: null,
  },
  thisOrThat: {
      questionId: 0,
      choices: { sekerliKola: null, ardagorsoyy: null },
      result: null,
  }
};

interface SharedDataContextType {
  data: SharedData;
  setMood: (userId: ProfileId, moodId: string) => void;
  sendMissYou: (targetUserId: ProfileId) => void;
  dismissMissYou: (userId: ProfileId) => void;
  setSharedSong: (song: Omit<SharedSong, 'liked'>) => void;
  toggleSongLike: () => void;
  addMemory: (memory: Omit<Memory, 'id'>) => void;
  deleteMemory: (memoryId: string) => void;
  playMove: (index: number, player: ProfileId) => void;
  resetGame: () => void;
  playRPS: (userId: ProfileId, move: RockPaperScissorsMove) => void;
  resetRPS: () => void;
  setChallengeAnswer: (userId: ProfileId, answer: string) => void;
  submitChallengeGuess: (userId: ProfileId, guess: string) => void;
  chooseThisOrThat: (userId: ProfileId, choice: 'A' | 'B') => void;
  nextThisOrThatQuestion: () => void;
  loading: boolean;
  profiles: Record<ProfileId, User>;
  updateProfile: (userId: ProfileId, updates: Partial<Pick<User, 'name' | 'avatar' | 'password'>>) => void;
}

export const SharedDataContext = createContext<SharedDataContextType | undefined>(undefined);

const calculateWinner = (squares: (ProfileId | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a] as ProfileId, line: lines[i] };
      }
    }
    return null;
  };

export const SharedDataProvider: React.FC<{ children: ReactNode, initialProfiles: Record<ProfileId, User> }> = ({ children, initialProfiles }) => {
  const [data, setData] = useState<SharedData>(initialData);
  const [profiles, setProfiles] = useState<Record<ProfileId, User>>(initialProfiles);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    try {
      const storedData = localStorage.getItem(LOCAL_STORAGE_KEY_DATA);
      if (storedData) {
        let parsedData = JSON.parse(storedData) as SharedData;
        
        const today = new Date();
        
        // Reset TicTacToe if not present
        if (!parsedData.ticTacToe) parsedData.ticTacToe = initialData.ticTacToe;
        if (!parsedData.rockPaperScissors) parsedData.rockPaperScissors = initialData.rockPaperScissors;
         if (!parsedData.thisOrThat) parsedData.thisOrThat = initialData.thisOrThat;
        

        // --- Daily Resets & Updates ---
        const dayIndex = getDayOfYear(today);
        
        // Couple's Challenge Logic
        const challengeQuestionId = dayIndex % COUPLE_CHALLENGE_QUESTIONS.length;
        if (!parsedData.coupleChallenge || parsedData.coupleChallenge.questionId !== challengeQuestionId) {
            parsedData.coupleChallenge = {
                questionId: challengeQuestionId,
                subject: dayIndex % 2 === 0 ? 'sekerliKola' : 'ardagorsoyy',
                correctAnswer: null,
                guess: null,
                result: null,
            };
        }
        
        // This or That Logic
        const thisOrThatId = dayIndex % THIS_OR_THAT_QUESTIONS.length;
        if (!parsedData.thisOrThat || parsedData.thisOrThat.questionId !== thisOrThatId) {
            parsedData.thisOrThat = {
                questionId: thisOrThatId,
                choices: { sekerliKola: null, ardagorsoyy: null },
                result: null,
            }
        }

        // Reset individual streaks if mood not set yesterday or today
        Object.keys(parsedData.moods).forEach(key => {
            const userId = key as ProfileId;
            const lastEntry = parsedData.moods[userId];
            if (lastEntry && !isSameDay(new Date(lastEntry.timestamp), today) && !isYesterday(new Date(lastEntry.timestamp), today)) {
                parsedData.moodStreaks[userId] = 0;
            }
        });

        setData(parsedData);
      }
      
      const storedProfiles = localStorage.getItem(LOCAL_STORAGE_KEY_PROFILES);
      if (storedProfiles) {
          const parsedProfiles = JSON.parse(storedProfiles);
          setProfiles(prev => ({
              sekerliKola: { ...prev.sekerliKola, ...parsedProfiles.sekerliKola },
              ardagorsoyy: { ...prev.ardagorsoyy, ...parsedProfiles.ardagorsoyy },
          }));
      }

    } catch (error) {
      console.error("Failed to load data from localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!loading) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY_DATA, JSON.stringify(data));
        localStorage.setItem(LOCAL_STORAGE_KEY_PROFILES, JSON.stringify(profiles));
      } catch (error) {
        console.error("Failed to save data to localStorage", error);
      }
    }
  }, [data, profiles, loading]);

  const setMood = useCallback((userId: ProfileId, moodId: string) => {
    setData(prevData => {
        const now = new Date();
        const lastEntry = prevData.moods[userId];
        let newPersonalStreak = prevData.moodStreaks[userId] || 0;
        if (lastEntry) {
            if (!isSameDay(new Date(lastEntry.timestamp), now)) {
                if (isYesterday(new Date(lastEntry.timestamp), now)) {
                    newPersonalStreak++;
                } else {
                    newPersonalStreak = 1;
                }
            }
        } else {
            newPersonalStreak = 1;
        }
        
        const newMoodEntry: MoodEntry = { moodId, timestamp: now.getTime() };
        const newMoods = { ...prevData.moods, [userId]: newMoodEntry };

        const partnerId = userId === 'sekerliKola' ? 'ardagorsoyy' : 'sekerliKola';
        const partnerMoodEntry = newMoods[partnerId];

        let newCoupleStreak = prevData.coupleDailyStreak;
        let newLongestCoupleStreak = prevData.longestCoupleStreak;
        let newPoints = prevData.points;
        
        if (partnerMoodEntry && isSameDay(new Date(partnerMoodEntry.timestamp), now)) {
            newPoints += 10;
        }

        if (newCoupleStreak > newLongestCoupleStreak) {
            newLongestCoupleStreak = newCoupleStreak;
        }

        return {
            ...prevData,
            moods: newMoods,
            moodStreaks: { ...prevData.moodStreaks, [userId]: newPersonalStreak },
            coupleDailyStreak: newCoupleStreak,
            longestCoupleStreak: newLongestCoupleStreak,
            points: newPoints,
        };
    });
  }, []);
  
  const sendMissYou = useCallback((targetUserId: ProfileId) => {
    setData(prevData => ({ ...prevData, missYou: { ...prevData.missYou, [targetUserId]: true } }));
  }, []);

  const dismissMissYou = useCallback((userId: ProfileId) => {
    setData(prevData => ({ ...prevData, missYou: { ...prevData.missYou, [userId]: false } }));
  }, []);

  const setSharedSong = useCallback((song: Omit<SharedSong, 'liked'>) => {
    setData(prevData => ({ ...prevData, sharedSong: { ...song, liked: false } }));
  }, []);

  const toggleSongLike = useCallback(() => {
    setData(prevData => ({ ...prevData, sharedSong: { ...prevData.sharedSong, liked: !prevData.sharedSong.liked } }));
  }, []);

  const addMemory = useCallback((memory: Omit<Memory, 'id'>) => {
    const newMemory: Memory = { ...memory, id: Date.now().toString() };
    setData(prevData => ({ ...prevData, memories: [newMemory, ...prevData.memories] }));
  }, []);
  
  const deleteMemory = useCallback((memoryId: string) => {
    setData(prevData => ({
        ...prevData,
        memories: prevData.memories.filter(mem => mem.id !== memoryId)
    }));
  }, []);

  const playMove = useCallback((index: number, player: ProfileId) => {
    setData(prevData => {
        const { board, currentPlayer, winner } = prevData.ticTacToe;
        if (winner || board[index] || player !== currentPlayer) return prevData;

        const newBoard = [...board];
        newBoard[index] = player;
        const winResult = calculateWinner(newBoard);
        const isDraw = newBoard.every(square => square !== null);

        return { ...prevData, ticTacToe: { ...prevData.ticTacToe, board: newBoard, currentPlayer: player === 'sekerliKola' ? 'ardagorsoyy' : 'sekerliKola', winner: winResult ? winResult.winner : isDraw ? 'draw' : null, winningLine: winResult ? winResult.line : null } }
    });
  }, []);

  const resetGame = useCallback(() => {
    setData(prevData => ({ ...prevData, ticTacToe: { ...initialData.ticTacToe, currentPlayer: prevData.ticTacToe.currentPlayer === 'sekerliKola' ? 'ardagorsoyy' : 'sekerliKola' } }));
  }, []);

  const playRPS = useCallback((userId: ProfileId, move: RockPaperScissorsMove) => {
    setData(prevData => {
        const currentMoves = { ...prevData.rockPaperScissors.moves, [userId]: move };
        const partnerId = userId === 'sekerliKola' ? 'ardagorsoyy' : 'sekerliKola';
        const userMove = currentMoves[userId];
        const partnerMove = currentMoves[partnerId];
        let winner: ProfileId | 'draw' | null = null;

        if (userMove && partnerMove) {
            if (userMove === partnerMove) {
                winner = 'draw';
            } else if (
                (userMove === 'rock' && partnerMove === 'scissors') ||
                (userMove === 'scissors' && partnerMove === 'paper') ||
                (userMove === 'paper' && partnerMove === 'rock')
            ) {
                winner = userId;
            } else {
                winner = partnerId;
            }
        }

        return { ...prevData, rockPaperScissors: { moves: currentMoves, winner } };
    });
  }, []);

  const resetRPS = useCallback(() => {
      setData(prevData => ({...prevData, rockPaperScissors: initialData.rockPaperScissors}));
  }, []);

  const setChallengeAnswer = useCallback((userId: ProfileId, answer: string) => {
    setData(prevData => {
        if (prevData.coupleChallenge.subject !== userId) return prevData;
        return { ...prevData, points: prevData.points, coupleChallenge: { ...prevData.coupleChallenge, correctAnswer: answer } };
    });
  }, []);

  const submitChallengeGuess = useCallback((userId: ProfileId, guess: string) => {
    setData(prevData => {
        if (prevData.coupleChallenge.subject === userId || !prevData.coupleChallenge.correctAnswer) return prevData;
        
        const isCorrect = prevData.coupleChallenge.correctAnswer.trim().toLowerCase() === guess.trim().toLowerCase();
        const newPoints = isCorrect ? prevData.points + 20 : prevData.points;
        
        return { ...prevData, points: newPoints, coupleChallenge: { ...prevData.coupleChallenge, guess, result: isCorrect ? 'correct' : 'incorrect' } };
    });
  }, []);

  const chooseThisOrThat = useCallback((userId: ProfileId, choice: 'A' | 'B') => {
      setData(prevData => {
          if (prevData.thisOrThat.choices[userId]) return prevData; // Already chosen

          const newChoices = { ...prevData.thisOrThat.choices, [userId]: choice };
          const partnerId = userId === 'sekerliKola' ? 'ardagorsoyy' : 'sekerliKola';
          const partnerChoice = newChoices[partnerId];
          let result: 'match' | 'no_match' | null = null;
          let newPoints = prevData.points;

          if (partnerChoice) {
              result = choice === partnerChoice ? 'match' : 'no_match';
              if(result === 'match') newPoints += 5;
          }

          return { ...prevData, points: newPoints, thisOrThat: { ...prevData.thisOrThat, choices: newChoices, result } };
      })
  }, []);

  const nextThisOrThatQuestion = useCallback(() => {
      setData(prevData => {
          const nextId = (prevData.thisOrThat.questionId + 1) % THIS_OR_THAT_QUESTIONS.length;
          return {
              ...prevData,
              thisOrThat: {
                  questionId: nextId,
                  choices: { sekerliKola: null, ardagorsoyy: null },
                  result: null,
              }
          }
      })
  }, []);
  
  const updateProfile = useCallback((userId: ProfileId, updates: Partial<Pick<User, 'name' | 'avatar' | 'password'>>) => {
    setProfiles(prevProfiles => ({ ...prevProfiles, [userId]: { ...prevProfiles[userId], ...updates } }));
  }, []);

  return (
    <SharedDataContext.Provider value={{ data, setMood, sendMissYou, dismissMissYou, setSharedSong, toggleSongLike, addMemory, deleteMemory, playMove, resetGame, playRPS, resetRPS, setChallengeAnswer, submitChallengeGuess, chooseThisOrThat, nextThisOrThatQuestion, loading, profiles, updateProfile }}>
      {children}
    </SharedDataContext.Provider>
  );
};