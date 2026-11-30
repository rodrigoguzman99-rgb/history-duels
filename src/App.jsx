import React, { useState, useEffect } from 'react';
import {
  Shield, Trophy, Crown, Swords, Users, Play, ChevronRight, Plus, Trash2,
  RefreshCw, CheckCircle2, XCircle, Sparkles, Edit3, Monitor, Medal,
  Castle, Landmark, Crosshair, QrCode, LogOut, Copy, Lock, BookOpen, FolderPlus, LogIn
} from 'lucide-react';

import { initializeApp, getApps } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import {
  getFirestore, doc, setDoc, getDoc, updateDoc, deleteDoc, onSnapshot,
  collection, query, where, getDocs, serverTimestamp
} from 'firebase/firestore';

const getEnvVar = (key, fallback) => {
  try {
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
      return import.meta.env[key];
    }
  } catch (e) {}
  try {
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
      return process.env[key];
    }
  } catch (e) {}
  return fallback;
};

const firebaseConfig = {
  apiKey: getEnvVar("VITE_FIREBASE_API_KEY", "AIzaSyAJm9iI9WXkKWvGUUwL6PbVRBTgTT8HFIo"),
  authDomain: getEnvVar("VITE_FIREBASE_AUTH_DOMAIN", "history-duels.firebaseapp.com"),
  projectId: getEnvVar("VITE_FIREBASE_PROJECT_ID", "history-duels"),
  storageBucket: getEnvVar("VITE_FIREBASE_STORAGE_BUCKET", "history-duels.firebasestorage.app"),
  messagingSenderId: getEnvVar("VITE_FIREBASE_MESSAGING_SENDER_ID", "473993411857"),
  appId: getEnvVar("VITE_FIREBASE_APP_ID", "1:473993411857:web:671bc6171ae5dbf47a6d29")
};

const isFirebaseConfigured = firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("PEGA_AQUI");

let app, auth, db, googleProvider;
if (isFirebaseConfigured) {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  auth = getAuth(app);
  db = getFirestore(app);
  googleProvider = new GoogleAuthProvider();
}

const HERALDIC_CRESTS = [
  { id: 'lion', name: 'León Dorado', pngUrl: '/escudos/leon.png' },
  { id: 'bull', name: 'Toro Bravío', pngUrl: '/escudos/toro.png' },
  { id: 'eagle', name: 'Águila Imperial', pngUrl: '/escudos/aguila.png' },
  { id: 'tower', name: 'Torre Fortificada', pngUrl: '/escudos/torre.png' },
  { id: 'horse', name: 'Corcel de Guerra', pngUrl: '/escudos/caballo.png' },
  { id: 'sword', name: 'Espada Cruzada', pngUrl: '/escudos/espada.png' },
  { id: 'crown', name: 'Corona Real', pngUrl: '/escudos/corona.png' },
  { id: 'wolf', name: 'Lobo del Norte', pngUrl: '/escudos/lobo.png' }
];

const HeraldicShield = ({ crestId, size = 'md' }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const crest = HERALDIC_CRESTS.find(c => c.id === crestId) || HERALDIC_CRESTS[0];

  const sizeClasses = {
    xs: 'w-5 h-6',
    sm: 'w-7 h-8',
    md: 'w-11 h-12',
    lg: 'w-20 h-22'
  };

  if (!imgFailed) {
    return (
      <img
        src={crest.pngUrl}
        alt={crest.name}
        onError={() => setImgFailed(true)}
        className={`${sizeClasses[size] || sizeClasses.md} object-contain shrink-0 drop-shadow-md`}
      />
    );
  }

  const renderCrestContent = () => {
    switch (crestId) {
      case 'lion':
        return (
          <g>
            <path d="M14 14 L50 8 L86 14 L84 54 C80 76 50 94 50 94 C50 94 20 76 16 54 Z" fill="#14110f" stroke="#f59e0b" strokeWidth="4.5" />
            <path d="M50 18 L45 26 L35 21 L36 30 L25 29 L30 39 L22 45 L30 51 L25 61 L35 63 L34 73 L44 71 L50 81 L56 71 L66 73 L65 63 L75 61 L70 51 L78 45 L70 39 L75 29 L64 30 L65 21 L55 26 Z" fill="#eab308" />
            <path d="M36 36 C36 29 64 29 64 36 L62 52 L55 61 L45 61 L38 52 Z" fill="#facc15" />
            <polygon points="39,41 47,43 41,45" fill="#14110f" />
            <polygon points="61,41 53,43 59,45" fill="#14110f" />
            <polygon points="46,50 54,50 50,55" fill="#14110f" />
          </g>
        );
      case 'bull':
        return (
          <g>
            <path d="M16 14 Q50 8 84 14 L82 52 C80 76 50 94 50 94 C50 94 20 76 18 52 Z" fill="#1c1917" stroke="#78716c" strokeWidth="5" />
            <path d="M33 34 C16 32 8 22 16 11 C15 20 22 25 35 26 Z" fill="#f8fafc" />
            <path d="M67 34 C84 32 92 22 84 11 C85 20 78 25 65 26 Z" fill="#f8fafc" />
            <path d="M34 27 L66 27 L71 42 L61 68 L39 68 L29 42 Z" fill="#dc2626" />
            <polygon points="36,42 45,45 38,47" fill="#ffffff" />
            <polygon points="64,42 55,45 62,47" fill="#ffffff" />
            <rect x="40" y="57" width="20" height="10" rx="4" fill="#71717a" />
          </g>
        );
      case 'eagle':
        return (
          <g>
            <path d="M22 18 L38 14 L50 22 L62 14 L78 18 L82 54 C78 76 50 92 50 92 C50 92 22 76 18 54 Z" fill="#1e3a8a" stroke="#eab308" strokeWidth="5" />
            <path d="M44 46 C30 38 22 22 25 8 C20 12 16 20 17 28 C13 24 11 32 14 40 C11 40 12 49 18 54 C24 58 34 57 42 54 Z" fill="#78350f" />
            <path d="M56 46 C70 38 78 22 75 8 C80 12 84 20 83 28 C87 24 89 32 86 40 C89 40 88 49 82 54 C76 58 66 57 58 54 Z" fill="#78350f" />
            <path d="M44 42 C44 34 56 34 56 42 L58 62 L50 74 L42 62 Z" fill="#92400e" />
            <circle cx="50" cy="36" r="6" fill="#92400e" />
            <path d="M55 35 L62 38 L55 40 Z" fill="#fde047" />
          </g>
        );
      case 'tower':
        return (
          <g>
            <path d="M14 10 L86 10 L86 52 C86 76 50 94 50 94 C50 94 14 76 14 52 Z" fill="#334155" stroke="#cbd5e1" strokeWidth="5" />
            <path d="M34 32 L34 24 L40 24 L40 30 L47 30 L47 24 L53 24 L53 30 L60 30 L60 24 L66 24 L66 32 L63 36 L65 72 L35 72 L37 36 Z" fill="#f8fafc" />
            <path d="M45 72 L45 56 C45 52 55 52 55 56 L55 72 Z" fill="#1e293b" />
          </g>
        );
      case 'horse':
        return (
          <g>
            <path d="M22 24 Q50 18 78 24 L75 56 C72 74 50 88 50 88 C50 88 28 74 25 56 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="4" />
            <path d="M47 32 L53 30 L58 36 L58 48 L63 45 L66 53 L60 58 L55 55 L56 68 L52 74 L48 73 L50 63 L44 65 L40 71 L37 68 L42 58 L44 49 L35 51 L31 46 L35 43 L43 44 L44 38 L40 37 L42 33 Z" fill="#0f172a" />
          </g>
        );
      case 'sword':
        return (
          <g>
            <path d="M12 10 L88 10 L84 54 C80 76 50 94 50 94 C50 94 20 76 16 54 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="5" />
            <path d="M30 24 L70 64 M70 24 L30 64" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
          </g>
        );
      case 'crown':
        return (
          <g>
            <path d="M14 10 C32 16 68 16 86 10 L84 54 C80 76 50 94 50 94 C50 94 20 76 16 54 Z" fill="#422006" stroke="#facc15" strokeWidth="5" />
            <path d="M28 62 L26 36 L40 48 L50 28 L60 48 L74 36 L72 62 Z" fill="#facc15" />
          </g>
        );
      default:
        return (
          <g>
            <path d="M14 10 L86 10 L82 54 C78 76 50 94 50 94 C50 94 22 76 18 54 Z" fill="#1e293b" stroke="#818cf8" strokeWidth="5" />
            <path d="M32 22 L42 34 L58 34 L68 22 L70 46 L50 74 L30 46 Z" fill="#c7d2fe" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 100 100" className={`${sizeClasses[size] || sizeClasses.md} shrink-0 drop-shadow-md`}>
      {renderCrestContent()}
    </svg>
  );
};

const STARTER_DECK_QUESTIONS = [
  { id: 1, question: "¿En qué año se produjo la Caída del Imperio Romano de Occidente?", options: ["476 d.C.", "1492 d.C.", "1789 d.C."], correct: 0 },
  { id: 2, question: "¿Qué tratado dividió el imperio de Carlomagno entre sus nietos en el año 843?", options: ["Tratado de Tordesillas", "Tratado de Verdún", "Tratado de Utrecht"], correct: 1 },
  { id: 3, question: "¿Cuál de estos reyes es conocido como 'El Hechizado' en la historia de España?", options: ["Felipe II", "Carlos II", "Fernando VII"], correct: 1 },
  { id: 4, question: "¿Qué gran batalla marítima tuvo lugar en 1571 contra el Imperio Otomano?", options: ["Batalla de Lepanto", "Batalla de Trafalgar", "Armada Invencible"], correct: 0 },
  { id: 5, question: "¿Quién completó la primera vuelta al mundo tras la muerte de Magallanes?", options: ["Cristóbal Colón", "Juan Sebastián Elcano", "Francisco Pizarro"], correct: 1 },
  { id: 6, question: "¿En qué siglo se desarrolló principalmente la Revolución Industrial?", options: ["Siglo XVI", "Siglos XVIII y XIX", "Siglo XX"], correct: 1 },
  { id: 7, question: "¿Qué código legal mesopotámico es famoso por la ley del 'Ojo por ojo'?", options: ["Código de Justiniano", "Código de Hammurabi", "Leyes de Indias"], correct: 1 },
  { id: 8, question: "¿Qué acontecimiento marca el inicio de la Edad Contemporánea en 1789?", options: ["Descubrimiento de América", "Revolución Francesa", "Caída de Constantinopla"], correct: 1 },
  { id: 9, question: "¿Qué civilización construyó las pirámides de Guiza?", options: ["Imperio Romano", "Antiguo Egipto", "Imperio Persa"], correct: 1 },
  { id: 10, question: "¿Quién fue la reina castellana que financió el viaje de Cristóbal Colón?", options: ["Isabel la Católica", "Juana la Loca", "Isabel II"], correct: 0 }
];

const ERA_THEMES = {
  dieciseisavos: {
    name: 'DIECISEISAVOS: ERA ANTIGUA',
    bgColor: 'from-stone-950 via-amber-950/40 to-stone-950',
    borderColor: 'border-amber-700/60',
    headerBg: 'bg-amber-950/80',
    accentColor: 'text-amber-400',
    icon: Landmark
  },
  octavos: {
    name: 'OCTAVOS: ERA MEDIEVAL',
    bgColor: 'from-red-950/40 via-stone-950 to-amber-950/40',
    borderColor: 'border-red-700/60',
    headerBg: 'bg-red-950/80',
    accentColor: 'text-red-400',
    icon: Castle
  },
  cuartos: {
    name: 'CUARTOS: EDAD MODERNA',
    bgColor: 'from-slate-950 via-yellow-950/30 to-stone-950',
    borderColor: 'border-yellow-600/60',
    headerBg: 'bg-yellow-950/80',
    accentColor: 'text-yellow-400',
    icon: Shield
  },
  semis: {
    name: 'SEMIFINALES: ÉPOCA CONTEMPORÁNEA',
    bgColor: 'from-emerald-950/30 via-slate-950 to-zinc-950',
    borderColor: 'border-emerald-600/60',
    headerBg: 'bg-emerald-950/80',
    accentColor: 'text-emerald-400',
    icon: Crosshair
  },
  final: {
    name: '⚡ GRAN FINAL DE GLORIA ⚡',
    bgColor: 'from-amber-950 via-yellow-900/40 to-amber-950',
    borderColor: 'border-amber-400',
    headerBg: 'bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 text-slate-950 font-black',
    accentColor: 'text-amber-300',
    icon: Crown
  }
};

const READING_LOCK_MS = 8000;
const FEEDBACK_TRANSITION_MS = 3500;

const sanitizeQuestionsForDeck = (rawQuestions = [], deckId = '') => {
  if (!Array.isArray(rawQuestions)) return [];
  return rawQuestions
    .filter(q => q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length === 3)
    .map((q, i) => ({
      id: q.id ?? `${deckId || 'q'}-${i}-${Math.random().toString(36).slice(2, 7)}`,
      deckId: q.deckId || deckId || null,
      question: q.question,
      options: [...q.options],
      correct: Number(q.correct) || 0
    }));
};

export default function App() {
  const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const urlPin = urlParams?.get('pin') || '';

  const [roleMode, setRoleMode] = useState(urlPin ? 'student' : 'teacher');
  const [teacherUser, setTeacherUser] = useState(null);
  const [notification, setNotification] = useState(null);

  const showToast = (msg, type = 'info') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const [decks, setDecks] = useState([
    {
      id: 'default-deck',
      title: 'Historia Universal y de España (Plantilla)',
      questions: sanitizeQuestionsForDeck(STARTER_DECK_QUESTIONS, 'default-deck')
    }
  ]);
  const [activeDeckId, setActiveDeckId] = useState('default-deck');
  const [newDeckTitle, setNewDeckTitle] = useState('');
  const [showNewDeckInput, setShowNewDeckInput] = useState(false);
  const [confirmDeleteDeck, setConfirmDeleteDeck] = useState(false);

  const activeDeck = decks.find(d => d.id === activeDeckId) || decks[0] || null;
  const questions = activeDeck ? sanitizeQuestionsForDeck(activeDeck.questions, activeDeck.id) : [];

  const [showEditorModal, setShowEditorModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [formQuestion, setFormQuestion] = useState('');
  const [formOptA, setFormOptA] = useState('');
  const [formOptB, setFormOptB] = useState('');
  const [formOptC, setFormOptC] = useState('');
  const [formCorrect, setFormCorrect] = useState(0);

  const [pinCode, setPinCode] = useState(() => urlPin || Math.floor(100000 + Math.random() * 900000).toString());
  const [players, setPlayers] = useState([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [tournamentState, setTournamentState] = useState('lobby');
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [bracketRounds, setBracketRounds] = useState([]);
  const [champion, setChampion] = useState(null);
  const [matchDeckQuestions, setMatchDeckQuestions] = useState([]);
  const [matchDeckTitle, setMatchDeckTitle] = useState('');
  const [clockOffsetMs, setClockOffsetMs] = useState(0);
  const [nowTimestamp, setNowTimestamp] = useState(Date.now());

  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [joinPinInput, setJoinPinInput] = useState(urlPin);
  const [joinNameInput, setJoinNameInput] = useState('');
  const [joinCrestInput, setJoinCrestInput] = useState('lion');

  useEffect(() => {
    if (tournamentState !== 'in_progress') return;
    const interval = setInterval(() => setNowTimestamp(Date.now() + clockOffsetMs), 200);
    return () => clearInterval(interval);
  }, [tournamentState, clockOffsetMs]);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setTeacherUser(user);
      if (user) {
        await loadTeacherDecks(user.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  const loadTeacherDecks = async (uid) => {
    if (!isFirebaseConfigured) return;
    try {
      const q = query(collection(db, 'decks'), where('ownerId', '==', uid));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const loaded = snap.docs.map(d => {
          const raw = d.data();
          return {
            id: d.id,
            ...raw,
            questions: sanitizeQuestionsForDeck(raw.questions || [], d.id)
          };
        });
        setDecks(loaded);
        setActiveDeckId(loaded[0].id);
      } else {
        const cleanDeck = {
          ownerId: uid,
          title: 'Nueva Batería de Clase',
          questions: [],
          updatedAt: Date.now()
        };
        const newRef = doc(collection(db, 'decks'));
        await setDoc(newRef, cleanDeck);
        setDecks([{ id: newRef.id, ...cleanDeck }]);
        setActiveDeckId(newRef.id);
      }
    } catch (err) {
      console.error("Error cargando baterías:", err);
    }
  };

  useEffect(() => {
    if (!isFirebaseConfigured || roleMode !== 'teacher') return;
    const roomRef = doc(db, 'rooms', pinCode);
    setDoc(roomRef, {
      pin: pinCode,
      teacherId: teacherUser?.uid || 'guest',
      tournamentState,
      currentRoundIndex,
      players,
      bracketRounds,
      champion,
      matchDeckQuestions,
      matchDeckTitle,
      updatedAt: Date.now(),
      serverUpdatedAt: serverTimestamp()
    }, { merge: true }).catch(console.error);
  }, [pinCode, roleMode, teacherUser]);

  useEffect(() => {
    if (!isFirebaseConfigured || !pinCode || pinCode.length !== 6) return;
    const roomRef = doc(db, 'rooms', pinCode);
    const unsub = onSnapshot(roomRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        if (typeof data.updatedAt === 'number') {
          const diff = data.updatedAt - Date.now();
          if (Math.abs(diff) < 3600000) {
            setClockOffsetMs(diff);
          }
        }
        setPlayers(data.players || []);
        setTournamentState(data.tournamentState || 'lobby');
        setCurrentRoundIndex(data.currentRoundIndex || 0);
        setBracketRounds(data.bracketRounds || []);
        setChampion(data.champion || null);
        if (Array.isArray(data.matchDeckQuestions)) {
          setMatchDeckQuestions(sanitizeQuestionsForDeck(data.matchDeckQuestions, data.matchDeckId || 'room-deck'));
        }
        if (typeof data.matchDeckTitle === 'string') {
          setMatchDeckTitle(data.matchDeckTitle);
        }
      }
    });
    return () => unsub();
  }, [pinCode]);

  const syncRoomToCloud = async (updates) => {
    if (!isFirebaseConfigured) return;
    try {
      const roomRef = doc(db, 'rooms', pinCode);
      await updateDoc(roomRef, { ...updates, updatedAt: Date.now(), serverUpdatedAt: serverTimestamp() });
    } catch (err) {
      console.error("Error sincronizando sala:", err);
    }
  };

  const handleGoogleLogin = async () => {
    if (!isFirebaseConfigured) {
      showToast("Configura tus claves de Firebase en App.jsx para activar el Login con Google.", "warning");
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
      showToast("¡Sesión iniciada con Google!", "success");
    } catch (error) {
      showToast("No se pudo iniciar sesión con Google.", "error");
    }
  };

  const handleGoogleLogout = async () => {
    if (!isFirebaseConfigured) return;
    await signOut(auth);
    setTeacherUser(null);
    showToast("Sesión cerrada.", "info");
  };

  const handleCreateNewDeck = async (e) => {
    e.preventDefault();
    if (!newDeckTitle.trim()) return;
    const newDeckData = {
      ownerId: teacherUser?.uid || 'local',
      title: newDeckTitle.trim(),
      questions: [],
      updatedAt: Date.now()
    };

    if (isFirebaseConfigured && teacherUser) {
      const ref = doc(collection(db, 'decks'));
      await setDoc(ref, newDeckData);
      const created = { id: ref.id, ...newDeckData };
      setDecks([...decks, created]);
      setActiveDeckId(ref.id);
    } else {
      const localId = `deck-${Date.now()}`;
      const created = { id: localId, ...newDeckData };
      setDecks([...decks, created]);
      setActiveDeckId(localId);
    }
    setNewDeckTitle('');
    setShowNewDeckInput(false);
    setConfirmDeleteDeck(false);
    showToast("Nueva batería vacía creada. Añade tus preguntas.", "success");
  };

  const handleDeleteActiveDeck = async () => {
    if (!activeDeck) return;
    if (!confirmDeleteDeck) {
      setConfirmDeleteDeck(true);
      setTimeout(() => setConfirmDeleteDeck(false), 4000);
      return;
    }

    const deckToDeleteId = activeDeck.id;
    const remaining = decks.filter(d => d.id !== deckToDeleteId);

    if (isFirebaseConfigured && teacherUser && !deckToDeleteId.startsWith('default')) {
      try {
        await deleteDoc(doc(db, 'decks', deckToDeleteId));
      } catch (err) {
        console.error("Error borrando batería:", err);
      }
    }

    if (remaining.length > 0) {
      setDecks(remaining);
      setActiveDeckId(remaining[0].id);
    } else {
      const freshId = `deck-${Date.now()}`;
      const freshDeck = {
        id: freshId,
        ownerId: teacherUser?.uid || 'local',
        title: 'Batería Nueva',
        questions: [],
        updatedAt: Date.now()
      };
      if (isFirebaseConfigured && teacherUser) {
        const ref = doc(collection(db, 'decks'));
        await setDoc(ref, { ...freshDeck, id: ref.id });
        freshDeck.id = ref.id;
      }
      setDecks([freshDeck]);
      setActiveDeckId(freshDeck.id);
    }

    setConfirmDeleteDeck(false);
    showToast("Batería eliminada por completo.", "info");
  };

  const handleSaveQuestion = async (e) => {
    e.preventDefault();
    if (!activeDeck) return;
    if (!formQuestion.trim() || !formOptA.trim() || !formOptB.trim() || !formOptC.trim()) {
      showToast("Completa el enunciado y las 3 opciones.", "error");
      return;
    }

    const questionData = {
      id: editingQuestion ? editingQuestion.id : `q-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      deckId: activeDeck.id,
      question: formQuestion.trim(),
      options: [formOptA.trim(), formOptB.trim(), formOptC.trim()],
      correct: Number(formCorrect)
    };

    const updatedQuestions = editingQuestion
      ? questions.map(q => q.id === editingQuestion.id ? questionData : q)
      : [...questions, questionData];

    setDecks(decks.map(d => d.id === activeDeck.id ? { ...d, questions: updatedQuestions, updatedAt: Date.now() } : d));

    if (isFirebaseConfigured && teacherUser && !activeDeck.id.startsWith('default')) {
      await updateDoc(doc(db, 'decks', activeDeck.id), {
        questions: updatedQuestions,
        updatedAt: Date.now()
      });
    }

    setEditingQuestion(null);
    setFormQuestion('');
    setFormOptA('');
    setFormOptB('');
    setFormOptC('');
    setFormCorrect(0);
    showToast("Pregunta guardada en la batería.", "success");
  };

  const handleDeleteQuestion = async (qId) => {
    if (!activeDeck) return;
    const updatedQuestions = questions.filter(q => q.id !== qId);
    setDecks(decks.map(d => d.id === activeDeck.id ? { ...d, questions: updatedQuestions, updatedAt: Date.now() } : d));

    if (isFirebaseConfigured && teacherUser && !activeDeck.id.startsWith('default')) {
      await updateDoc(doc(db, 'decks', activeDeck.id), {
        questions: updatedQuestions,
        updatedAt: Date.now()
      });
    }
    showToast("Pregunta eliminada de la batería.", "info");
  };

  const handleStudentJoinSession = async (e) => {
    e.preventDefault();
    const cleanPin = joinPinInput.trim();
    if (cleanPin.length !== 6) {
      showToast("Introduce un PIN válido de 6 dígitos.", "error");
      return;
    }
    if (!joinNameInput.trim()) {
      showToast("Escribe tu nombre o apodo.", "error");
      return;
    }

    if (isFirebaseConfigured) {
      const roomRef = doc(db, 'rooms', cleanPin);
      const roomSnap = await getDoc(roomRef);
      if (!roomSnap.exists()) {
        showToast("No existe ninguna sala activa con ese PIN.", "error");
        return;
      }
      const roomData = roomSnap.data();
      if (typeof roomData.updatedAt === 'number') {
        const diff = roomData.updatedAt - Date.now();
        if (Math.abs(diff) < 3600000) setClockOffsetMs(diff);
      }
      const currentPlayers = roomData.players || [];

      const existing = currentPlayers.find(p => p.name.toLowerCase() === joinNameInput.trim().toLowerCase());
      if (existing) {
        setPinCode(cleanPin);
        setSelectedStudentId(existing.id);
        showToast(`¡Reconectado como ${existing.name}!`, "success");
        return;
      }

      if (roomData.tournamentState !== 'lobby') {
        showToast("El torneo ya ha comenzado.", "error");
        return;
      }
      if (currentPlayers.length >= 32) {
        showToast("La sala ya tiene 32 participantes.", "error");
        return;
      }

      const newStudent = {
        id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        name: joinNameInput.trim(),
        crest: joinCrestInput
      };

      await updateDoc(roomRef, {
        players: [...currentPlayers, newStudent],
        updatedAt: Date.now()
      });

      setPinCode(cleanPin);
      setSelectedStudentId(newStudent.id);
      setJoinNameInput('');
      showToast(`¡Bienvenido a la batalla, ${newStudent.name}!`, "success");
      return;
    }

    if (cleanPin !== pinCode) {
      showToast("El PIN no coincide con la sala local.", "error");
      return;
    }
    const newStudent = {
      id: Date.now().toString(),
      name: joinNameInput.trim(),
      crest: joinCrestInput
    };
    setPlayers(prev => [...prev, newStudent]);
    setSelectedStudentId(newStudent.id);
    setJoinNameInput('');
    showToast(`¡${newStudent.name} unido a la sala!`, "success");
  };

  const handleAddPlayerManual = async (e) => {
    e.preventDefault();
    if (!newPlayerName.trim() || players.length >= 32) return;
    const randomCrest = HERALDIC_CRESTS[players.length % HERALDIC_CRESTS.length].id;
    const updatedPlayers = [...players, { id: Date.now().toString(), name: newPlayerName.trim(), crest: randomCrest }];
    setPlayers(updatedPlayers);
    setNewPlayerName('');
    await syncRoomToCloud({ players: updatedPlayers });
  };

  const handleRemovePlayer = async (id) => {
    const updatedPlayers = players.filter(p => p.id !== id);
    setPlayers(updatedPlayers);
    await syncRoomToCloud({ players: updatedPlayers });
  };

  const getRoundNameByTotalPlayers = (total, isPrelim = false, duels = 0, byes = 0) => {
    if (isPrelim && byes > 0) return `Ronda Preliminar (${total} inscritos • ${duels} duelos • ${byes} pases directos)`;
    if (total === 32 || total > 16) return 'Dieciseisavos de Final';
    if (total === 16 || total > 8) return 'Octavos de Final';
    if (total === 8 || total > 4) return 'Cuartos de Final';
    if (total === 4 || total > 2) return 'Semifinales';
    return 'Gran Final';
  };

  const getPhaseThemeByTotalPlayers = (total) => {
    if (total > 16) return ERA_THEMES.dieciseisavos;
    if (total > 8) return ERA_THEMES.octavos;
    if (total > 4) return ERA_THEMES.cuartos;
    if (total > 2) return ERA_THEMES.semis;
    return ERA_THEMES.final;
  };

  const pickQuestionFromStrictPool = (pool, usedIds = [], lastQuestionId = null) => {
    const strictPool = Array.isArray(pool) ? pool : [];
    if (strictPool.length === 0) return null;

    let candidates = strictPool.filter(q => !usedIds.includes(q.id));
    if (candidates.length === 0) {
      candidates = strictPool.filter(q => q.id !== lastQuestionId);
      if (candidates.length === 0) candidates = strictPool;
    }

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    return {
      ...chosen,
      options: [...chosen.options]
    };
  };

  const startTournament = async () => {
    const total = players.length;
    if (total < 2) {
      showToast("Se necesitan al menos 2 alumnos inscritos.", "error");
      return;
    }

    const lockedDeckQuestions = sanitizeQuestionsForDeck(questions, activeDeck?.id || 'selected');
    if (lockedDeckQuestions.length === 0) {
      showToast("La batería seleccionada está vacía. Añade al menos 1 pregunta antes de empezar.", "error");
      return;
    }

    const lockedDeckTitle = activeDeck?.title || 'Batería Seleccionada';
    const lockedDeckId = activeDeck?.id || 'selected';
    const nowSynced = Date.now() + clockOffsetMs;

    let shuffled = [...players].sort(() => Math.random() - 0.5);
    let targetTier = total > 16 ? 16 : total > 8 ? 8 : total > 4 ? 4 : total > 2 ? 2 : 1;
    const numDuels = total - targetTier;
    const numByes = total - (numDuels * 2);

    const byePlayers = shuffled.slice(0, numByes);
    const activeRound1Players = shuffled.slice(numByes);

    const initialMatches = [];
    for (let i = 0; i < activeRound1Players.length; i += 2) {
      const q = pickQuestionFromStrictPool(lockedDeckQuestions, [], null);
      initialMatches.push({
        id: `r0-m${i / 2}`,
        p1: activeRound1Players[i],
        p2: activeRound1Players[i + 1],
        score1: 0,
        score2: 0,
        winner: null,
        currentQuestion: q,
        usedQuestionIds: [q.id],
        p1LockedChoice: null,
        p2LockedChoice: null,
        turn: 'both',
        questionStartTime: nowSynced,
        lastOutcome: null
      });
    }

    const firstRound = {
      roundIndex: 0,
      name: getRoundNameByTotalPlayers(total, true, numDuels, numByes),
      shortName: numByes > 0 ? 'Ronda Preliminar' : getRoundNameByTotalPlayers(total),
      matches: initialMatches,
      byePlayers,
      totalPlayersCount: total
    };

    const newRounds = [firstRound];
    setMatchDeckQuestions(lockedDeckQuestions);
    setMatchDeckTitle(lockedDeckTitle);
    setBracketRounds(newRounds);
    setCurrentRoundIndex(0);
    setTournamentState('in_progress');
    setChampion(null);

    await syncRoomToCloud({
      matchDeckId: lockedDeckId,
      matchDeckTitle: lockedDeckTitle,
      matchDeckQuestions: lockedDeckQuestions,
      bracketRounds: newRounds,
      currentRoundIndex: 0,
      tournamentState: 'in_progress',
      champion: null
    });
  };

  const handleAnswerSubmit = async (matchId, playerId, selectedOptionIndex) => {
    const newRounds = JSON.parse(JSON.stringify(bracketRounds));
    const currentRound = newRounds[currentRoundIndex];
    const match = currentRound?.matches.find(m => m.id === matchId);

    if (!match || match.winner || !match.currentQuestion) return;

    const effectiveDeck = matchDeckQuestions.length > 0
      ? matchDeckQuestions
      : sanitizeQuestionsForDeck(questions, activeDeck?.id || 'selected');

    const nowSynced = Date.now() + clockOffsetMs;
    if (match.questionStartTime && nowSynced - match.questionStartTime < READING_LOCK_MS) return;

    const isP1 = match.p1.id === playerId;
    const q = match.currentQuestion;
    const isCorrect = selectedOptionIndex === q.correct;

    if (match.turn === 'both') {
      if (isP1) match.p1LockedChoice = selectedOptionIndex;
      else match.p2LockedChoice = selectedOptionIndex;

      if (isCorrect) {
        if (isP1) match.score1 += 1;
        else match.score2 += 1;
        resolveQuestionOutcome(match, {
          type: 'scored',
          scorerId: playerId,
          scorerName: isP1 ? match.p1.name : match.p2.name,
          correctText: q.options[q.correct],
          timestamp: nowSynced
        }, effectiveDeck, nowSynced);
      } else {
        match.turn = isP1 ? 'p2_retry' : 'p1_retry';
      }
    } else if ((match.turn === 'p1_retry' && isP1) || (match.turn === 'p2_retry' && !isP1)) {
      if (isP1) match.p1LockedChoice = selectedOptionIndex;
      else match.p2LockedChoice = selectedOptionIndex;

      if (isCorrect) {
        if (isP1) match.score1 += 1;
        else match.score2 += 1;
        resolveQuestionOutcome(match, {
          type: 'scored',
          scorerId: playerId,
          scorerName: isP1 ? match.p1.name : match.p2.name,
          correctText: q.options[q.correct],
          timestamp: nowSynced
        }, effectiveDeck, nowSynced);
      } else {
        resolveQuestionOutcome(match, {
          type: 'both_failed',
          scorerId: null,
          scorerName: null,
          correctText: q.options[q.correct],
          timestamp: nowSynced
        }, effectiveDeck, nowSynced);
      }
    }

    setBracketRounds(newRounds);
    await syncRoomToCloud({ bracketRounds: newRounds });
  };

  const resolveQuestionOutcome = (match, outcome, strictPool, nowSynced) => {
    match.lastOutcome = outcome;
    if (match.score1 >= 2) {
      match.winner = match.p1;
    } else if (match.score2 >= 2) {
      match.winner = match.p2;
    } else {
      const prevQuestionId = match.currentQuestion?.id ?? null;
      const usedList = Array.isArray(match.usedQuestionIds) ? match.usedQuestionIds : [];
      const nextQ = pickQuestionFromStrictPool(strictPool, usedList, prevQuestionId);
      match.currentQuestion = nextQ;
      match.usedQuestionIds = nextQ
        ? (usedList.length >= strictPool.length ? [nextQ.id] : [...usedList, nextQ.id])
        : usedList;
      match.p1LockedChoice = null;
      match.p2LockedChoice = null;
      match.turn = 'both';
      match.questionStartTime = nowSynced + FEEDBACK_TRANSITION_MS;
    }
  };

  const advanceToNextRound = async () => {
    const currentRound = bracketRounds[currentRoundIndex];
    if (!currentRound.matches.every(m => m.winner !== null)) {
      showToast("Aún quedan duelos activos en esta ronda.", "warning");
      return;
    }

    const effectiveDeck = matchDeckQuestions.length > 0
      ? matchDeckQuestions
      : sanitizeQuestionsForDeck(questions, activeDeck?.id || 'selected');

    if (effectiveDeck.length === 0) {
      showToast("No hay preguntas disponibles en la batería activa.", "error");
      return;
    }

    const nowSynced = Date.now() + clockOffsetMs;
    let winners = [...currentRound.matches.map(m => m.winner), ...(currentRound.byePlayers || [])];
    if (winners.length === 1) {
      setChampion(winners[0]);
      setTournamentState('finished');
      await syncRoomToCloud({ champion: winners[0], tournamentState: 'finished' });
      return;
    }

    let shuffled = [...winners].sort(() => Math.random() - 0.5);
    let targetTier = shuffled.length > 16 ? 16 : shuffled.length > 8 ? 8 : shuffled.length > 4 ? 4 : shuffled.length > 2 ? 2 : 1;
    const numDuels = shuffled.length - targetTier;
    const numByes = shuffled.length - (numDuels * 2);

    const nextByes = shuffled.slice(0, numByes);
    const activePlayers = shuffled.slice(numByes);

    const nextMatches = [];
    for (let i = 0; i < activePlayers.length; i += 2) {
      const q = pickQuestionFromStrictPool(effectiveDeck, [], null);
      nextMatches.push({
        id: `r${currentRoundIndex + 1}-m${i / 2}`,
        p1: activePlayers[i],
        p2: activePlayers[i + 1],
        score1: 0,
        score2: 0,
        winner: null,
        currentQuestion: q,
        usedQuestionIds: [q.id],
        p1LockedChoice: null,
        p2LockedChoice: null,
        turn: 'both',
        questionStartTime: nowSynced,
        lastOutcome: null
      });
    }

    const nextRoundObj = {
      roundIndex: currentRoundIndex + 1,
      name: getRoundNameByTotalPlayers(winners.length, false, numDuels, nextByes.length),
      shortName: getRoundNameByTotalPlayers(winners.length),
      matches: nextMatches,
      byePlayers: nextByes,
      totalPlayersCount: winners.length
    };

    const updatedRounds = [...bracketRounds, nextRoundObj];
    const nextIdx = currentRoundIndex + 1;

    setBracketRounds(updatedRounds);
    setCurrentRoundIndex(nextIdx);
    await syncRoomToCloud({ bracketRounds: updatedRounds, currentRoundIndex: nextIdx });
  };

  const resetToLobby = async () => {
    setTournamentState('lobby');
    setBracketRounds([]);
    setCurrentRoundIndex(0);
    setChampion(null);
    setMatchDeckQuestions([]);
    setMatchDeckTitle('');
    await syncRoomToCloud({
      tournamentState: 'lobby',
      bracketRounds: [],
      currentRoundIndex: 0,
      champion: null,
      matchDeckQuestions: [],
      matchDeckTitle: ''
    });
  };

  const buildFullBracketColumns = () => {
    if (!bracketRounds || bracketRounds.length === 0) return { leftCols: [], rightCols: [], finalMatch: null };
    const r0 = bracketRounds[0];
    let slots = r0.matches.length + (r0.byePlayers ? r0.byePlayers.length : 0);
    let totalStages = 1;
    while (slots > 1) {
      slots = Math.ceil(slots / 2);
      totalStages++;
    }

    const allStages = [];
    for (let s = 0; s < totalStages; s++) {
      if (bracketRounds[s]) {
        const roundData = bracketRounds[s];
        const combinedNodes = [
          ...roundData.matches.map(m => ({ type: 'match', data: m })),
          ...(roundData.byePlayers || []).map(p => ({ type: 'bye', player: p }))
        ];
        allStages.push({
          stageIndex: s,
          title: roundData.shortName,
          isCurrent: s === currentRoundIndex,
          isPast: s < currentRoundIndex,
          nodes: combinedNodes
        });
      } else {
        const prevCount = allStages[s - 1].nodes.length;
        const nextCount = Math.max(1, Math.ceil(prevCount / 2));
        allStages.push({
          stageIndex: s,
          title: getRoundNameByTotalPlayers(nextCount * 2),
          isCurrent: false,
          isPast: false,
          nodes: Array.from({ length: nextCount }, (_, idx) => ({ type: 'tbd', id: `tbd-s${s}-${idx}` }))
        });
      }
    }

    const finalStage = allStages[allStages.length - 1];
    const finalMatch = finalStage?.nodes[0] || null;
    const outerStages = allStages.slice(0, -1);

    return {
      leftCols: outerStages.map(st => ({ ...st, nodes: st.nodes.slice(0, Math.ceil(st.nodes.length / 2)) })),
      rightCols: outerStages.map(st => ({ ...st, nodes: st.nodes.slice(Math.ceil(st.nodes.length / 2)) })).reverse(),
      finalMatch,
      finalStage
    };
  };

  const renderBracketNode = (node, idx, isCurrentStage) => {
    if (node.type === 'match') {
      const m = node.data;
      const p1Won = m.winner?.id === m.p1.id;
      const p2Won = m.winner?.id === m.p2.id;
      return (
        <div key={m.id} className={`w-44 bg-slate-950/95 border rounded-lg overflow-hidden shadow-lg ${
          m.winner ? 'border-emerald-500/70' : isCurrentStage ? 'border-amber-400 ring-1 ring-amber-400/40' : 'border-slate-800'
        }`}>
          <div className={`flex items-center justify-between px-2 py-1 text-[11px] border-b border-slate-800/80 ${p1Won ? 'bg-emerald-950/80 text-emerald-200 font-bold' : 'text-slate-200'}`}>
            <span className="truncate max-w-[120px] flex items-center gap-1.5">
              <HeraldicShield crestId={m.p1.crest} size="xs" />
              <span className="truncate">{m.p1.name}</span>
            </span>
            <span className={`font-mono font-black px-1.5 rounded text-[10px] ${p1Won ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-amber-400'}`}>{m.score1}</span>
          </div>
          <div className={`flex items-center justify-between px-2 py-1 text-[11px] ${p2Won ? 'bg-emerald-950/80 text-emerald-200 font-bold' : 'text-slate-200'}`}>
            <span className="truncate max-w-[120px] flex items-center gap-1.5">
              <HeraldicShield crestId={m.p2.crest} size="xs" />
              <span className="truncate">{m.p2.name}</span>
            </span>
            <span className={`font-mono font-black px-1.5 rounded text-[10px] ${p2Won ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-amber-400'}`}>{m.score2}</span>
          </div>
        </div>
      );
    }
    if (node.type === 'bye') {
      return (
        <div key={`bye-${node.player.id}`} className="w-44 bg-indigo-950/70 border border-indigo-500/50 rounded-lg px-2.5 py-2 shadow flex items-center justify-between">
          <span className="text-[11px] font-bold text-indigo-200 truncate max-w-[110px] flex items-center gap-1.5">
            <HeraldicShield crestId={node.player.crest} size="xs" />
            <span className="truncate">{node.player.name}</span>
          </span>
          <span className="text-[9px] font-mono font-black bg-indigo-500/30 text-indigo-200 px-1.5 py-0.5 rounded">PASE</span>
        </div>
      );
    }
    return (
      <div key={node.id || idx} className="w-44 bg-slate-950/50 border border-slate-800/80 border-dashed rounded-lg overflow-hidden opacity-60">
        <div className="px-2 py-1 text-[10px] text-slate-500 border-b border-slate-800/60">Por definir</div>
        <div className="px-2 py-1 text-[10px] text-slate-500">Por definir</div>
      </div>
    );
  };

  const joinUrl = typeof window !== 'undefined' ? `${window.location.origin}/?pin=${pinCode}` : `https://historyduels.vercel.app/?pin=${pinCode}`;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(joinUrl)}`;

  const handleCopyInviteLink = () => {
    navigator.clipboard?.writeText(joinUrl);
    showToast("Enlace directo con PIN copiado al portapapeles.", "success");
  };

  const currentRoundObj = bracketRounds[currentRoundIndex];
  const currentPhaseTheme = tournamentState === 'in_progress' && currentRoundObj
    ? getPhaseThemeByTotalPlayers(currentRoundObj.totalPlayersCount)
    : ERA_THEMES.dieciseisavos;

  const { leftCols, rightCols, finalMatch, finalStage } = buildFullBracketColumns();

  return (
    <div className={`min-h-screen bg-gradient-to-b ${currentPhaseTheme.bgColor} text-slate-100 font-sans flex flex-col transition-all duration-700`}>

      {notification && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 border-2 border-amber-500 text-amber-200 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3">
          <Shield className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-xs font-bold">{notification.msg}</span>
        </div>
      )}

      <header className="bg-slate-950/90 border-b border-amber-800/40 backdrop-blur sticky top-0 z-40 px-4 py-3 flex flex-wrap items-center justify-between shadow-2xl">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-amber-600 to-yellow-700 rounded-xl shadow-lg border border-amber-300/40">
            <Swords className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-100 flex items-center gap-2">
              HISTORY DUELS
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono uppercase border ${
                isFirebaseConfigured ? 'bg-emerald-950 border-emerald-500/50 text-emerald-300' : 'bg-amber-950 border-amber-500/50 text-amber-300'
              }`}>
                {isFirebaseConfigured ? 'EN VIVO • CLOUD' : 'MODO LOCAL'}
              </span>
            </h1>
            <p className="text-xs text-slate-400">Campeonato Táctico de Historia por Eliminatorias</p>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-2 sm:mt-0">
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-amber-900/40">
            <button
              onClick={() => setRoleMode('teacher')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                roleMode === 'teacher' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-amber-200'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Profesor</span>
            </button>
            <button
              onClick={() => setRoleMode('student')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition ${
                roleMode === 'student' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-amber-200'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Alumno</span>
            </button>
          </div>

          {roleMode === 'teacher' && (
            teacherUser ? (
              <div className="flex items-center gap-2 bg-slate-900 border border-amber-700/50 px-3 py-1.5 rounded-xl">
                <img src={teacherUser.photoURL} alt={teacherUser.displayName} className="w-6 h-6 rounded-full border border-amber-400" />
                <span className="text-xs font-bold text-amber-200 hidden md:inline">{teacherUser.displayName}</span>
                <button onClick={handleGoogleLogout} title="Cerrar sesión" className="text-slate-400 hover:text-rose-400">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={handleGoogleLogin}
                className="bg-white hover:bg-slate-100 text-slate-900 font-bold px-3 py-1.5 rounded-xl text-xs flex items-center gap-2 shadow transition"
              >
                <LogIn className="w-4 h-4 text-amber-600" />
                <span>Entrar con Google</span>
              </button>
            )
          )}
        </div>
      </header>

      {/* VISTA PROFESOR */}
      {roleMode === 'teacher' && (
        <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full space-y-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-950/90 border-2 border-amber-600/60 rounded-2xl p-4 shadow-2xl flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-amber-400 font-bold block mb-1">PIN DE SALA EN PIZARRA</span>
                <span className="text-3xl lg:text-4xl font-mono font-black text-amber-300 tracking-widest">
                  {pinCode}
                </span>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={handleCopyInviteLink}
                    className="text-[10px] bg-amber-950 hover:bg-amber-900 text-amber-200 border border-amber-600/50 px-2.5 py-1 rounded-lg flex items-center gap-1 font-bold transition"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copiar Enlace</span>
                  </button>
                </div>
              </div>
              <div className="bg-white p-1.5 rounded-xl border-2 border-amber-400 shadow-lg flex flex-col items-center shrink-0">
                <img src={qrImageUrl} alt="QR Acceso Sala" className="w-20 h-20" />
                <span className="text-[8px] font-mono font-black text-slate-950 mt-0.5">ESCANEA PARA ENTRAR</span>
              </div>
            </div>

            <div className="bg-slate-950/90 border border-amber-900/50 rounded-2xl p-4 flex flex-col justify-between shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 uppercase font-bold">Estado de la Partida</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-950 text-amber-300 border border-amber-500/50">
                  {tournamentState === 'lobby' && `Sala Abierta: ${players.length}/32`}
                  {tournamentState === 'in_progress' && `${bracketRounds[currentRoundIndex]?.shortName}`}
                  {tournamentState === 'finished' && '¡Campeón Coronado!'}
                </span>
              </div>

              {tournamentState === 'in_progress' && matchDeckTitle && (
                <p className="text-[11px] text-emerald-300 font-semibold truncate mt-1">
                  Batería en juego: {matchDeckTitle}
                </p>
              )}

              <div className="mt-3">
                {tournamentState === 'lobby' && (
                  <button
                    onClick={startTournament}
                    disabled={players.length < 2}
                    className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-black py-2.5 px-4 rounded-xl transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    <span>INICIAR CAMPEONATO ({players.length}/32)</span>
                  </button>
                )}

                {tournamentState === 'in_progress' && (
                  <button
                    onClick={advanceToNextRound}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black py-2.5 px-4 rounded-xl transition shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>AVANZAR A LA SIGUIENTE FASE</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                )}

                {tournamentState === 'finished' && (
                  <button
                    onClick={resetToLobby}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold py-2.5 px-4 rounded-xl transition border border-amber-600/40 flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Volver a la Sala</span>
                  </button>
                )}
              </div>
            </div>

            <div className="bg-slate-950/90 border border-amber-900/50 rounded-2xl p-4 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-slate-400 uppercase font-bold flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                    <span>Batería Activa</span>
                  </span>
                  <span className="text-xs font-mono text-amber-400 font-extrabold">{questions.length} Preguntas</span>
                </div>

                {showNewDeckInput ? (
                  <form onSubmit={handleCreateNewDeck} className="flex gap-1.5">
                    <input
                      type="text"
                      placeholder="Nombre (ej: 4º ESO Guerra Fría)"
                      value={newDeckTitle}
                      onChange={(e) => setNewDeckTitle(e.target.value)}
                      className="flex-1 bg-slate-900 border border-amber-600 rounded-lg px-2 py-1 text-xs text-white"
                    />
                    <button type="submit" className="bg-amber-500 text-slate-950 font-bold px-2.5 py-1 rounded-lg text-xs">Crear</button>
                    <button type="button" onClick={() => setShowNewDeckInput(false)} className="bg-slate-800 text-slate-300 px-2 py-1 rounded-lg text-xs">✕</button>
                  </form>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <select
                      value={activeDeck?.id || ''}
                      onChange={(e) => { setActiveDeckId(e.target.value); setConfirmDeleteDeck(false); }}
                      className="flex-1 bg-slate-900 border border-amber-800/60 rounded-lg px-2.5 py-1.5 text-xs text-amber-200 font-semibold focus:outline-none"
                    >
                      {decks.map(d => (
                        <option key={d.id} value={d.id}>{d.title}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => setShowNewDeckInput(true)}
                      title="Nueva batería vacía"
                      className="bg-slate-900 hover:bg-slate-800 border border-amber-700/50 text-amber-300 p-1.5 rounded-lg"
                    >
                      <FolderPlus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleDeleteActiveDeck}
                      title={confirmDeleteDeck ? "Pulsa otra vez para confirmar borrado" : "Eliminar batería actual"}
                      className={`border p-1.5 rounded-lg transition flex items-center gap-1 text-[10px] font-bold ${
                        confirmDeleteDeck
                          ? 'bg-rose-600 border-rose-400 text-white'
                          : 'bg-slate-900 hover:bg-rose-950/60 border-amber-700/50 text-rose-400'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                      {confirmDeleteDeck && <span>¿Borrar?</span>}
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={() => { setEditingQuestion(null); setFormQuestion(''); setFormOptA(''); setFormOptB(''); setFormOptC(''); setFormCorrect(0); setShowEditorModal(true); }}
                className="mt-3 w-full bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-700/50 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
              >
                <Edit3 className="w-4 h-4" />
                <span>Editar / Añadir Preguntas ({questions.length})</span>
              </button>
            </div>
          </div>

          {tournamentState === 'lobby' && (
            <div className="bg-slate-950/90 border-2 border-amber-900/60 rounded-3xl p-6 shadow-2xl">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 border-b border-amber-900/40 pb-4">
                <div>
                  <h2 className="text-2xl font-serif font-bold text-amber-300 flex items-center gap-2">
                    <Users className="w-6 h-6 text-amber-500" />
                    Participantes Conectados ({players.length}/32)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Los alumnos aparecerán aquí automáticamente al escanear el código QR o introducir el PIN <strong>{pinCode}</strong>.
                  </p>
                </div>

                <form onSubmit={handleAddPlayerManual} className="flex gap-2 w-full md:w-auto">
                  <input
                    type="text"
                    placeholder="Añadir alumno manualmente..."
                    value={newPlayerName}
                    onChange={(e) => setNewPlayerName(e.target.value)}
                    className="bg-slate-900 border border-amber-800/60 rounded-xl px-4 py-2 text-xs text-amber-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  />
                  <button type="submit" className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-4 py-2 rounded-xl text-xs flex items-center gap-1">
                    <Plus className="w-4 h-4" />
                    <span>Añadir</span>
                  </button>
                </form>
              </div>

              {players.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-2xl">
                  <QrCode className="w-12 h-12 text-amber-500/40 mx-auto mb-2" />
                  <p className="text-sm font-bold text-slate-400">Esperando a que los alumnos escaneen el QR...</p>
                  <p className="text-xs text-slate-500 mt-1">También puedes añadir participantes de prueba arriba.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {players.map((player) => (
                    <div key={player.id} className="bg-slate-900 border border-amber-900/50 rounded-xl p-2.5 flex items-center justify-between group hover:border-amber-500/60 transition shadow">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <HeraldicShield crestId={player.crest} size="sm" />
                        <span className="font-semibold text-slate-200 text-xs truncate">{player.name}</span>
                      </div>
                      <button onClick={() => handleRemovePlayer(player.id)} className="text-slate-600 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition p-1">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tournamentState === 'in_progress' && (
            <div className={`border-2 ${currentPhaseTheme.borderColor} bg-slate-950/85 rounded-3xl p-4 md:p-6 shadow-2xl overflow-x-auto`}>
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-amber-900/40">
                <h2 className="text-base md:text-lg font-serif font-black text-amber-200 uppercase">
                  {bracketRounds[currentRoundIndex]?.name}
                </h2>
                {matchDeckTitle && (
                  <span className="text-xs font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-500/40 px-3 py-1 rounded-full">
                    Mazo: {matchDeckTitle} ({matchDeckQuestions.length} preguntas)
                  </span>
                )}
              </div>

              <div className="flex items-stretch justify-between gap-4 min-w-max py-2 px-2">
                <div className="flex items-stretch gap-6">
                  {leftCols.map((col) => (
                    <div key={`left-col-${col.stageIndex}`} className="flex flex-col">
                      <div className={`text-center text-[10px] font-serif font-black uppercase tracking-widest mb-3 pb-1 border-b ${col.isCurrent ? 'text-amber-300 border-amber-400' : 'text-slate-400 border-slate-800'}`}>
                        {col.title}
                      </div>
                      <div className="flex-1 flex flex-col justify-around gap-3">
                        {col.nodes.map((node, nIdx) => (
                          <div key={nIdx} className="flex items-center">
                            {renderBracketNode(node, nIdx, col.isCurrent)}
                            <div className={`w-6 h-[2px] ${col.isCurrent || col.isPast ? 'bg-amber-500/60' : 'bg-slate-800'}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col items-center justify-center px-4 py-4 bg-gradient-to-b from-amber-950/40 via-slate-900/90 to-amber-950/40 border-2 border-amber-500/50 rounded-2xl shadow-2xl">
                  <span className="text-[10px] font-serif font-black uppercase tracking-widest text-amber-300 mb-3">👑 GRAN FINAL 👑</span>
                  <Trophy className="w-16 h-16 text-amber-400 mb-4 drop-shadow-[0_0_20px_rgba(251,191,36,0.7)] animate-pulse" />
                  {finalMatch && renderBracketNode(finalMatch, 0, finalStage?.isCurrent)}
                </div>

                <div className="flex items-stretch gap-6">
                  {rightCols.map((col) => (
                    <div key={`right-col-${col.stageIndex}`} className="flex flex-col">
                      <div className={`text-center text-[10px] font-serif font-black uppercase tracking-widest mb-3 pb-1 border-b ${col.isCurrent ? 'text-amber-300 border-amber-400' : 'text-slate-400 border-slate-800'}`}>
                        {col.title}
                      </div>
                      <div className="flex-1 flex flex-col justify-around gap-3">
                        {col.nodes.map((node, nIdx) => (
                          <div key={nIdx} className="flex items-center">
                            <div className={`w-6 h-[2px] ${col.isCurrent || col.isPast ? 'bg-amber-500/60' : 'bg-slate-800'}`} />
                            {renderBracketNode(node, nIdx, col.isCurrent)}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tournamentState === 'finished' && champion && (
            <div className="bg-gradient-to-b from-amber-950 via-slate-950 to-slate-950 border-4 border-amber-400 rounded-3xl p-8 shadow-2xl text-center my-8">
              <div className="inline-flex flex-col items-center mb-4 animate-bounce">
                <Crown className="w-16 h-16 text-amber-300 -mb-2" />
                <HeraldicShield crestId={champion.crest} size="lg" />
              </div>
              <h2 className="text-xs uppercase tracking-widest font-black text-amber-400 mb-1">¡CAMPEÓN SUPREMO DEL TORNEO!</h2>
              <h3 className="text-5xl font-serif font-black text-amber-300 mb-6">{champion.name}</h3>
              <button onClick={resetToLobby} className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-2.5 px-6 rounded-xl text-xs">
                Volver a la Sala Principal
              </button>
            </div>
          )}

        </main>
      )}

      {/* VISTA ALUMNO */}
      {roleMode === 'student' && (
        <main className="flex-1 p-4 max-w-md mx-auto w-full flex flex-col justify-center">
          {!selectedStudentId ? (
            <div className="bg-slate-950 border-4 border-amber-800/70 rounded-[32px] p-6 shadow-2xl space-y-5">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-yellow-700 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <Swords className="w-7 h-7 text-slate-950" />
                </div>
                <h2 className="font-serif text-2xl font-black text-amber-300">HISTORY DUELS</h2>
                <p className="text-xs text-slate-400">Introduce el PIN de la pizarra, tu nombre y elige tu blasón.</p>
              </div>

              <form onSubmit={handleStudentJoinSession} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-amber-400 font-bold mb-1">Código PIN de la Sala</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="123456"
                    value={joinPinInput}
                    onChange={(e) => setJoinPinInput(e.target.value)}
                    className="w-full bg-slate-900 border-2 border-amber-800/60 focus:border-amber-400 rounded-xl px-4 py-3 text-center font-mono text-2xl font-black tracking-widest text-amber-300 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-amber-400 font-bold mb-1">Tu Nombre de Usuario</label>
                  <input
                    type="text"
                    maxLength={24}
                    placeholder="Escribe tu nombre..."
                    value={joinNameInput}
                    onChange={(e) => setJoinNameInput(e.target.value)}
                    className="w-full bg-slate-900 border-2 border-amber-800/60 focus:border-amber-400 rounded-xl px-4 py-3 text-sm font-bold text-slate-100 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-amber-400 font-bold mb-2">Elige tu Escudo Heráldico</label>
                  <div className="grid grid-cols-4 gap-2">
                    {HERALDIC_CRESTS.map((crest) => {
                      const isSelected = joinCrestInput === crest.id;
                      return (
                        <button
                          key={crest.id}
                          type="button"
                          onClick={() => setJoinCrestInput(crest.id)}
                          className={`p-2 rounded-xl border-2 flex flex-col items-center justify-center transition ${
                            isSelected ? 'bg-amber-950/90 border-amber-400 scale-105 shadow-lg' : 'bg-slate-900 border-slate-800 opacity-80'
                          }`}
                        >
                          <HeraldicShield crestId={crest.id} size="md" />
                          <span className={`text-[9px] font-bold truncate w-full text-center mt-1 ${isSelected ? 'text-amber-300' : 'text-slate-400'}`}>
                            {crest.name.split(' ')[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-400 hover:to-yellow-500 text-slate-950 font-black py-3.5 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm">
                  <Shield className="w-5 h-5" />
                  <span>ENTRAR A LA SALA</span>
                </button>
              </form>
            </div>
          ) : (() => {
            const currentStudent = players.find(p => p.id === selectedStudentId);
            const activeMatch = bracketRounds[currentRoundIndex]?.matches.find(
              m => m.p1.id === selectedStudentId || m.p2.id === selectedStudentId
            );
            const hasDirectByeThisRound = Boolean(
              bracketRounds[currentRoundIndex]?.byePlayers?.some(p => p.id === selectedStudentId)
            );

            return (
              <div className="bg-slate-950 border-4 border-amber-900/60 rounded-[32px] p-5 shadow-2xl min-h-[480px] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-amber-900/40 pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <HeraldicShield crestId={currentStudent?.crest} size="sm" />
                    <span className="font-serif font-bold text-amber-300 text-xs">{currentStudent?.name}</span>
                  </div>
                  <button onClick={() => setSelectedStudentId(null)} className="text-slate-400 hover:text-rose-400">
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>

                {tournamentState === 'lobby' && (
                  <div className="my-auto text-center py-8 space-y-3">
                    <HeraldicShield crestId={currentStudent?.crest} size="lg" />
                    <h3 className="text-base font-serif font-bold text-amber-200">¡Estás dentro de la sala!</h3>
                    <p className="text-xs text-slate-400 px-4">Espera a que el profesor inicie el campeonato desde la pizarra.</p>
                  </div>
                )}

                {tournamentState === 'in_progress' && !activeMatch && hasDirectByeThisRound && (
                  <div className="my-auto text-center py-8 space-y-3">
                    <Medal className="w-12 h-12 text-amber-400 mx-auto animate-bounce" />
                    <p className="text-sm font-bold text-amber-300">¡Pase Directo!</p>
                    <p className="text-xs text-slate-400">Avanzas automáticamente a la siguiente ronda.</p>
                  </div>
                )}

                {tournamentState === 'in_progress' && !activeMatch && !hasDirectByeThisRound && (
                  <div className="my-auto text-center py-8 space-y-3">
                    <XCircle className="w-12 h-12 text-rose-500 mx-auto" />
                    <h4 className="text-base font-serif font-bold text-rose-400">HAS SIDO ELIMINADO</h4>
                    <p className="text-xs text-slate-400 px-4">Sigue el resto del campeonato en la pizarra.</p>
                  </div>
                )}

                {tournamentState === 'in_progress' && activeMatch && (() => {
                  const isP1 = activeMatch.p1.id === selectedStudentId;
                  const opponent = isP1 ? activeMatch.p2 : activeMatch.p1;
                  const myScore = isP1 ? activeMatch.score1 : activeMatch.score2;
                  const opponentScore = isP1 ? activeMatch.score2 : activeMatch.score1;
                  const myLockedChoice = isP1 ? activeMatch.p1LockedChoice : activeMatch.p2LockedChoice;
                  const isMyTurnToRetry = (isP1 && activeMatch.turn === 'p1_retry') || (!isP1 && activeMatch.turn === 'p2_retry');
                  const isOpponentRetrying = (isP1 && activeMatch.turn === 'p2_retry') || (!isP1 && activeMatch.turn === 'p1_retry');

                  const isShowingTransition = activeMatch.lastOutcome && (nowTimestamp - activeMatch.lastOutcome.timestamp < FEEDBACK_TRANSITION_MS);
                  const elapsedMs = activeMatch.questionStartTime ? (nowTimestamp - activeMatch.questionStartTime) : READING_LOCK_MS;
                  const remainingLockSec = Math.max(0, Math.ceil((READING_LOCK_MS - elapsedMs) / 1000));
                  const isReadingLocked = remainingLockSec > 0;
                  const isDisabled = isReadingLocked || myLockedChoice !== null || isOpponentRetrying || activeMatch.winner !== null;

                  return (
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex items-center justify-between mb-3">
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-slate-400">TÚ</span>
                          <span className="text-lg font-mono font-black text-amber-400">{myScore} pts</span>
                        </div>
                        <span className="text-[9px] font-bold text-amber-300 bg-amber-950/60 px-2.5 py-1 rounded-full border border-amber-600/40">DUELO A 2 PTS</span>
                        <div className="flex flex-col items-center">
                          <span className="text-[10px] text-slate-400 truncate max-w-[80px]">{opponent.name}</span>
                          <span className="text-lg font-mono font-black text-slate-400">{opponentScore} pts</span>
                        </div>
                      </div>

                      {activeMatch.winner ? (
                        <div className="my-auto text-center py-6 bg-slate-900 border-2 border-amber-500 rounded-2xl p-4">
                          {activeMatch.winner.id === selectedStudentId ? (
                            <>
                              <Trophy className="w-12 h-12 text-amber-400 mx-auto mb-2 animate-bounce" />
                              <h4 className="text-base font-serif font-bold text-amber-300">¡VICTORIA!</h4>
                              <p className="text-xs text-slate-400 mt-1">Avanzas a la siguiente ronda.</p>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-12 h-12 text-rose-500 mx-auto mb-2" />
                              <h4 className="text-base font-serif font-bold text-rose-400">ELIMINADO</h4>
                              <p className="text-xs text-slate-400 mt-1">Sigue el torneo en la pizarra.</p>
                            </>
                          )}
                        </div>
                      ) : isShowingTransition ? (
                        (() => {
                          const outcome = activeMatch.lastOutcome;
                          const iScored = outcome.type === 'scored' && outcome.scorerId === selectedStudentId;
                          const rivalScored = outcome.type === 'scored' && outcome.scorerId !== selectedStudentId;
                          return (
                            <div className={`my-auto text-center py-8 px-4 rounded-2xl border-2 shadow-xl space-y-3 ${
                              iScored
                                ? 'bg-emerald-950/80 border-emerald-400 text-emerald-200'
                                : rivalScored
                                ? 'bg-rose-950/80 border-rose-500 text-rose-200'
                                : 'bg-slate-900 border-amber-500/70 text-amber-200'
                            }`}>
                              {iScored && (
                                <>
                                  <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto animate-bounce" />
                                  <h4 className="text-xl font-serif font-black text-emerald-300">¡GANAS UN PUNTO! (+1)</h4>
                                  <p className="text-xs text-emerald-100">¡Respuesta correcta! Prepárate para la siguiente pregunta...</p>
                                </>
                              )}
                              {rivalScored && (
                                <>
                                  <XCircle className="w-14 h-14 text-rose-400 mx-auto" />
                                  <h4 className="text-xl font-serif font-black text-rose-300">TU RIVAL HA ACERTADO</h4>
                                  <p className="text-xs text-rose-100"><strong>{outcome.scorerName}</strong> suma +1 punto.</p>
                                </>
                              )}
                              {outcome.type === 'both_failed' && (
                                <>
                                  <Shield className="w-14 h-14 text-amber-400 mx-auto" />
                                  <h4 className="text-lg font-serif font-black text-amber-300">¡LOS DOS HABÉIS FALLADO!</h4>
                                  <p className="text-xs text-slate-300">Ninguno suma punto.</p>
                                </>
                              )}
                              <div className="pt-2 border-t border-white/10 text-[11px] text-slate-200">
                                Respuesta correcta: <strong className="text-amber-300">{outcome.correctText}</strong>
                              </div>
                            </div>
                          );
                        })()
                      ) : (
                        <>
                          <div className="bg-slate-900 border-2 border-amber-900/60 rounded-2xl p-4 mb-3">
                            <p className="text-xs font-semibold text-slate-100 leading-snug">{activeMatch.currentQuestion?.question}</p>
                            <div className="mt-2 pt-2 border-t border-slate-800 text-[10px] font-medium">
                              {isReadingLocked ? (
                                <span className="text-amber-300 font-bold flex items-center gap-1.5 animate-pulse">
                                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                                  <span>Lee con atención... Desbloqueo en {remainingLockSec}s</span>
                                </span>
                              ) : activeMatch.turn === 'both' ? (
                                <span className="text-emerald-400 font-bold animate-pulse">⚡ ¡YA! Pulsa la respuesta correcta</span>
                              ) : isMyTurnToRetry ? (
                                <span className="text-emerald-400 font-bold">🎯 El rival falló. ¡Tu turno!</span>
                              ) : (
                                <span className="text-rose-400">⏳ Has fallado. Turno del rival...</span>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            {(activeMatch.currentQuestion?.options || []).map((opt, idx) => (
                              <button
                                key={idx}
                                disabled={isDisabled}
                                onClick={() => handleAnswerSubmit(activeMatch.id, selectedStudentId, idx)}
                                className={`w-full text-left p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                                  myLockedChoice === idx
                                    ? 'bg-amber-500 border-amber-300 text-slate-950 font-bold'
                                    : isReadingLocked
                                    ? 'bg-slate-900/90 border-amber-900/30 text-slate-300 cursor-not-allowed opacity-85'
                                    : isDisabled
                                    ? 'bg-slate-900 border-slate-800 text-slate-600'
                                    : 'bg-slate-900 border-amber-900/40 text-slate-200 hover:border-amber-400'
                                }`}
                              >
                                <span>{String.fromCharCode(65 + idx)}) {opt}</span>
                                {isReadingLocked && <Lock className="w-3.5 h-3.5 text-amber-500/70" />}
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })()}

                {tournamentState === 'finished' && (
                  <div className="my-auto text-center py-8 space-y-3">
                    <Crown className="w-12 h-12 text-amber-400 mx-auto" />
                    <h3 className="text-sm font-serif font-bold text-amber-300">¡Torneo Concluido!</h3>
                    {champion && <p className="text-xs text-slate-300">Campeón: <strong className="text-amber-300">{champion.name}</strong></p>}
                  </div>
                )}
              </div>
            );
          })()}
        </main>
      )}

      {showEditorModal && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-950 border-2 border-amber-500 rounded-3xl p-6 max-w-2xl w-full shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-amber-900/40 pb-3">
              <h3 className="text-base font-serif font-bold text-amber-300">
                Batería: {activeDeck?.title}
              </h3>
              <button onClick={() => setShowEditorModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleSaveQuestion} className="space-y-3 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
              <input
                type="text"
                value={formQuestion}
                onChange={(e) => setFormQuestion(e.target.value)}
                placeholder="Escribe el enunciado de la pregunta..."
                className="w-full bg-slate-950 border border-amber-900/60 rounded-xl p-2.5 text-xs text-amber-100"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { val: formOptA, set: setFormOptA, idx: 0, label: 'A' },
                  { val: formOptB, set: setFormOptB, idx: 1, label: 'B' },
                  { val: formOptC, set: setFormOptC, idx: 2, label: 'C' }
                ].map((opt) => (
                  <div key={opt.idx} className={`flex items-center gap-1.5 p-2 rounded-xl border ${formCorrect === opt.idx ? 'border-emerald-500 bg-emerald-950/30' : 'border-slate-800 bg-slate-950'}`}>
                    <input type="radio" checked={formCorrect === opt.idx} onChange={() => setFormCorrect(opt.idx)} className="accent-emerald-500" />
                    <input
                      type="text"
                      value={opt.val}
                      onChange={(e) => opt.set(e.target.value)}
                      placeholder={`Opción ${opt.label}`}
                      className="w-full bg-transparent text-xs text-slate-100 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
              <button type="submit" className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-2 rounded-xl text-xs">
                {editingQuestion ? 'Actualizar Pregunta' : '+ Añadir Pregunta a esta Batería'}
              </button>
            </form>

            <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
              {questions.length === 0 ? (
                <p className="text-center text-xs text-slate-500 py-4">Esta batería está vacía. Añade tu primera pregunta arriba.</p>
              ) : (
                questions.map((q, idx) => (
                  <div key={q.id} className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl flex items-center justify-between gap-2 text-xs">
                    <span className="truncate text-slate-200"><strong>{idx + 1}.</strong> {q.question}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => { setEditingQuestion(q); setFormQuestion(q.question); setFormOptA(q.options[0]); setFormOptB(q.options[1]); setFormOptC(q.options[2]); setFormCorrect(q.correct); }} className="text-amber-400 hover:underline">Editar</button>
                      <button onClick={() => handleDeleteQuestion(q.id)} className="text-rose-400 hover:underline">Borrar</button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
