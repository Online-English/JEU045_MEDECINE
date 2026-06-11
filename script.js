// =========================================================================
// --- BASE DE DONNÉES MÉDICALE (140 Mots de la Clinique sur 7 Niveaux) ---
// =========================================================================
const medicineData = [
    // NIVEAU 1 : L'Anatomie Externe & Corps Humain (20 mots)
    { en: "Head", fr: "Tête", emoji: "🧑", level: 1 },
    { en: "Face", fr: "Visage", emoji: "🧑", level: 1 },
    { en: "Eye", fr: "Œil", emoji: "👁️", level: 1 },
    { en: "Ear", fr: "Oreille", emoji: "👂", level: 1 },
    { en: "Nose", fr: "Nez", emoji: "👃", level: 1 },
    { en: "Mouth", fr: "Bouche", emoji: "👄", level: 1 },
    { en: "Tooth", fr: "Dent", emoji: "🦷", level: 1 },
    { en: "Neck", fr: "Cou", emoji: "🦒", level: 1 },
    { en: "Shoulder", fr: "Épaule", emoji: "🦾", level: 1 },
    { en: "Arm", fr: "Bras", emoji: "🦾", level: 1 },
    { en: "Hand", fr: "Main", emoji: "✋", level: 1 },
    { en: "Finger", fr: "Doigt", emoji: "☝️", level: 1 },
    { en: "Chest", fr: "Poitrine / Torse", emoji: "🫁", level: 1 },
    { en: "Stomach", fr: "Ventre", emoji: "🫃", level: 1 },
    { en: "Leg", fr: "Jambe", emoji: "🦵", level: 1 },
    { en: "Knee", fr: "Genou", emoji: "🦵", level: 1 },
    { en: "Foot", fr: "Pied", emoji: "🦶", level: 1 },
    { en: "Bone", fr: "Os", emoji: "🦴", level: 1 },
    { en: "Skin", fr: "Peau", emoji: "🛡️", level: 1 },
    { en: "Blood", fr: "Sang", emoji: "🩸", level: 1 },

    // NIVEAU 2 : Organes Internes & Systèmes Vitaux (20 mots)
    { en: "Brain", fr: "Cerveau", emoji: "🧠", level: 2 },
    { en: "Heart", fr: "Cœur", emoji: "🫀", level: 2 },
    { en: "Lung", fr: "Poumon", emoji: "🫁", level: 2 },
    { en: "Liver", fr: "Foie", emoji: "🫁", level: 2 },
    { en: "Kidney", fr: "Rein", emoji: "🫁", level: 2 },
    { en: "Stomach organ", fr: "Estomac", emoji: "🫃", level: 2 },
    { en: "Intestine", fr: "Intestin", emoji: "🪢", level: 2 },
    { en: "Muscle", fr: "Muscle", emoji: "💪", level: 2 },
    { en: "Vein", fr: "Veine", emoji: "🩸", level: 2 },
    { en: "Artery", fr: "Artère", emoji: "🩸", level: 2 },
    { en: "Nerve", fr: "Nerf", emoji: "⚡", level: 2 },
    { en: "Skull", fr: "Crâne", emoji: "💀", level: 2 },
    { en: "Spine", fr: "Colonne vertébrale", emoji: "🦴", level: 2 },
    { en: "Rib", fr: "Côte (Anatomie)", emoji: "🦴", level: 2 },
    { en: "Joint", fr: "Articulation", emoji: "🔗", level: 2 },
    { en: "Cell", fr: "Cellule", emoji: "🧫", level: 2 },
    { en: "Tissue", fr: "Tissu biologique", emoji: "🧫", level: 2 },
    { en: "Organ", fr: "Organe", emoji: "🫀", level: 2 },
    { en: "Skeleton", fr: "Squelette", emoji: "💀", level: 2 },
    { en: "Vessel", fr: "Vaisseau sanguin", emoji: "🩸", level: 2 },

    // NIVEAU 3 : Les Symptômes & Petits Maux Quotidiens (20 mots)
    { en: "Pain", fr: "Douleur", emoji: "😢", level: 3 },
    { en: "Fever", fr: "Fièvre", emoji: "🌡️", level: 3 },
    { en: "Cough", fr: "Toux / Tousser", emoji: "😷", level: 3 },
    { en: "Cold", fr: "Rhume", emoji: "🤧", level: 3 },
    { en: "Headache", fr: "Mal de tête", emoji: "🤕", level: 3 },
    { en: "Dizzy", fr: "Étourdi / Vertige", emoji: "🌀", level: 3 },
    { en: "Nausea", fr: "Nausée", emoji: "🤢", level: 3 },
    { en: "Sneeze", fr: "Éternuer", emoji: "🤧", level: 3 },
    { en: "Sore throat", fr: "Mal de gorge", emoji: "🧣", level: 3 },
    { en: "Rash", fr: "Éruption cutanée / Plaque", emoji: "💥", level: 3 },
    { en: "Bruise", fr: "Bleu / Ecchymose", emoji: "💥", level: 3 },
    { en: "Wound", fr: "Blessure / Plaie", emoji: "🩹", level: 3 },
    { en: "Bleeding", fr: "Saignement", emoji: "🩸", level: 3 },
    { en: "Swelling", fr: "Gonflement / Œdème", emoji: "🎈", level: 3 },
    { en: "Allergy", fr: "Allergie", emoji: "🤧", level: 3 },
    { en: "Cramp", fr: "Crampe", emoji: "⚡", level: 3 },
    { en: "Fatigue", fr: "Fatigue intense", emoji: "🥱", level: 3 },
    { en: "Infection", fr: "Infection", emoji: "🦠", level: 3 },
    { en: "Chills", fr: "Frissons", emoji: "🥶", level: 3 },
    { en: "Burn", fr: "Brûlure", emoji: "🔥", level: 3 },

    // NIVEAU 4 : Équipements Médicaux & Outils Cliniques (20 mots)
    { en: "Stethoscope", fr: "Stéthoscope", emoji: "⚗️", level: 4 },
    { en: "Thermometer", fr: "Thermomètre", emoji: "🌡️", level: 4 },
    { en: "Syringe", fr: "Seringue", emoji: "💉", level: 4 },
    { en: "Needle", fr: "Aiguille", emoji: "💉", level: 4 },
    { en: "Bandage", fr: "Bandage / Bande", emoji: "🩹", level: 4 },
    { en: "Cast", fr: "Plâtre (Fracture)", emoji: "🦴", level: 4 },
    { en: "Scalpel", fr: "Scalpel", emoji: "🔪", level: 4 },
    { en: "Tweezers", fr: "Pince à épiler / Pince fine", emoji: "✂️", level: 4 },
    { en: "Wheelchair", fr: "Fauteuil roulant", emoji: "🦽", level: 4 },
    { en: "Crutches", fr: "Béquilles", emoji: "🩼", level: 4 },
    { en: "X-ray", fr: "Radiographie / Rayons X", emoji: "🩻", level: 4 },
    { en: "MRI scanner", fr: "IRM", emoji: "🖥️", level: 4 },
    { en: "Microscope", fr: "Microscope", emoji: "🔬", level: 4 },
    { en: "Monitor", fr: "Moniteur / Écran", emoji: "🖥️", level: 4 },
    { en: "Gown", fr: "Blouse médicale", emoji: "👕", level: 4 },
    { en: "Mask", fr: "Masque chirurgical", emoji: "😷", level: 4 },
    { en: "Gloves", fr: "Gants en latex", emoji: "🧤", level: 4 },
    { en: "Sling", fr: "Écharpe de maintien", emoji: "🧣", level: 4 },
    { en: "Pipette", fr: "Pipette", emoji: "🧪", level: 4 },
    { en: "Scale", fr: "Pèse-personne / Balance", emoji: "⚖️", level: 4 },

    // NIVEAU 5 : Maladies, Infections & Pathologies (20 mots)
    { en: "Disease", fr: "Maladie (Général)", emoji: "🦠", level: 5 },
    { en: "Illness", fr: "Affection / Maladie", emoji: "😷", level: 5 },
    { en: "Virus", fr: "Virus", emoji: "🦠", level: 5 },
    { en: "Bacteria", fr: "Bactérie", emoji: "🦠", level: 5 },
    { en: "Flu", fr: "Grippe", emoji: "🤧", level: 5 },
    { en: "Asthma", fr: "Asthme", emoji: "🫁", level: 5 },
    { en: "Diabetes", fr: "Diabète", emoji: "🩸", level: 5 },
    { en: "Cancer", fr: "Cancer", emoji: "🧬", level: 5 },
    { en: "Stroke", fr: "AVC (Accident Vasculaire Cérébral)", emoji: "🧠", level: 5 },
    { en: "Heart attack", fr: "Crise cardiaque / Infarctus", emoji: "🫀", level: 5 },
    { en: "Allergy disease", fr: "Maladie allergique", emoji: "🤧", level: 5 },
    { en: "Pneumonia", fr: "Pneumonie", emoji: "🫁", level: 5 },
    { en: "Fracture", fr: "Fracture", emoji: "💥", level: 5 },
    { en: "Sprain", fr: "Entorse", emoji: "🦵", level: 5 },
    { en: "Concussion", fr: "Commotion cérébrale", emoji: "🧠", level: 5 },
    { en: "Tumor", fr: "Tumeur", emoji: "🧬", level: 5 },
    { en: "Arthritis", fr: "Arthrite", emoji: "🔗", level: 5 },
    { en: "Diabetes insulin", fr: "Insulinodépendance", emoji: "🩸", level: 5 },
    { en: "Infection pathogen", fr: "Agent pathogène", emoji: "🦠", level: 5 },
    { en: "Condition", fr: "Pathologie / État de santé", emoji: "📋", level: 5 },

    // NIVEAU 6 : Pharmacie, Traitements & Médicaments (20 mots)
    { en: "Medicine", fr: "Médicament / Médecine", emoji: "💊", level: 6 },
    { en: "Pill", fr: "Pilule / Cachet", emoji: "💊", level: 6 },
    { en: "Tablet", fr: "Comprimé", emoji: "💊", level: 6 },
    { en: "Capsule", fr: "Gélule", emoji: "💊", level: 6 },
    { en: "Syrup", fr: "Sirop", emoji: "🧪", level: 6 },
    { en: "Antibiotic", fr: "Antibiotique", emoji: "💊", level: 6 },
    { en: "Painkiller", fr: "Analgésique / Anti-douleur", emoji: "💊", level: 6 },
    { en: "Vaccine", fr: "Vaccin", emoji: "💉", level: 6 },
    { en: "Dose", fr: "Dose / Posologie", emoji: "🧪", level: 6 },
    { en: "Prescription", fr: "Ordonnance", emoji: "📜", level: 6 },
    { en: "Pharmacy", fr: "Pharmacie", emoji: "🏥", level: 6 },
    { en: "Ointment", fr: "Pommade / Onguent", emoji: "🧪", level: 6 },
    { en: "Drops", fr: "Gouttes (Yeux/Oreilles)", emoji: "💧", level: 6 },
    { en: "Injection", fr: "Piqûre / Injection", emoji: "💉", level: 6 },
    { en: "Therapy", fr: "Thérapie / Rééducation", emoji: "🧘", level: 6 },
    { en: "Treatment", fr: "Traitement", emoji: "🩹", level: 6 },
    { en: "Cure", fr: "Guérison / Remède", emoji: "💎", level: 6 },
    { en: "Side effect", fr: "Effet secondaire", emoji: "⚠️", level: 6 },
    { en: "Pharmacy drug", fr: "Substance pharmacologique", emoji: "💊", level: 6 },
    { en: "Band-Aid", fr: "Pansement / Pansement adhésif", emoji: "🩹", level: 6 },

    // NIVEAU 7 : Chirurgie, Urgences & Médecine du Futur (20 mots)
    { en: "Surgery", fr: "Chirurgie / Opération", emoji: "🔪", level: 7 },
    { en: "Operation", fr: "Opération chirurgicale", emoji: "🏥", level: 7 },
    { en: "Surgeon", fr: "Chirurgien / Chirurgienne", emoji: "🧑‍⚕️", level: 7 },
    { en: "Emergency", fr: "Urgence", emoji: "🚨", level: 7 },
    { en: "ER", fr: "Urgences (Service)", emoji: "🏥", level: 7 },
    { en: "ICU", fr: "Soins intensifs / Réanimation", emoji: "🏥", level: 7 },
    { en: "Vital signs", fr: "Constantes vitales", emoji: "📊", level: 7 },
    { en: "Pulse", fr: "Pouls", emoji: "🫀", level: 7 },
    { en: "Heart rate", fr: "Fréquence cardiaque", emoji: "📊", level: 7 },
    { en: "Blood pressure", fr: "Tension artérielle", emoji: "📊", level: 7 },
    { en: "Anesthesia", fr: "Anesthésie", emoji: "💤", level: 7 },
    { en: "Incision", fr: "Incision", emoji: "🔪", level: 7 },
    { en: "Stitches", fr: "Points de suture", emoji: "🧵", level: 7 },
    { en: "Transplant", fr: "Greffe / Transplantation", emoji: "🫀", level: 7 },
    { en: "Biopsy", fr: "Biopsie", emoji: "🔬", level: 7 },
    { en: "Diagnosis", fr: "Diagnostic", emoji: "🧠", level: 7 },
    { en: "Biotech", fr: "Biotechnologies", emoji: "💻", level: 7 },
    { en: "Implant", fr: "Implant cybernétique / Prothèse", emoji: "⚙️", level: 7 },
    { en: "Gene therapy", fr: "Thérapie génique", emoji: "🧬", level: 7 },
    { en: "CPR", fr: "Réanimation cardio-pulmonaire / RCP", emoji: "🫀", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES DE DIAGNOSTIC MATRICIEL ---
const badgesDatabase = [
    { id: "first_perfect", title: "Constantes Vitales Stables ! 🎯", desc: "Un perfect de 10/10 en Examen d'Étalonnage. Zéro erreur de diagnostic.", icon: "🧠", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Légende de la Clinique ! 🔥", desc: "Série mythique de 15 raccordements de tissus d'affilée sans pli pathologique.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Chirurgien Overclocké 🕒", desc: "20 profils moléculaires résolus en mode Code Rouge !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,243,255,0.4)]" },
    { id: "polyglotte", title: "Neurochirurgien Cybernétique 🦾", desc: "Tu as ouvert l'accès complet aux protocoles de médecine du futur de niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = medicineData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_med', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-dna text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-dna text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio breakdown:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF0055', '#00FFCC', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES ENREGISTREMENTS ERRONÉS ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_med', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_med', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- TITRES ET GRADES RATING ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Interne Externe 破";
    if (pLevel >= 3) title = "Praticien Hospitalier Débutant 🏥";
    if (pLevel >= 6) title = "Spécialiste de Trame Organique 🔬";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Interne Principal en Chirurgie 🚀";
    if (pLevel >= 12) title = "Chef de Clinique Bio-Tech 🏢";
    if (pLevel >= 15) title = "Neurochirurgien Cybernétique G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge complète des bio-données et la perte de ton historique ?")) {
        const keysToRemove = ['oe_total_points_med', 'oe_high_quiz_med', 'oe_high_speak_med', 'oe_high_timeattack_med', 'oe_max_streak_med', 'oe_fav_med', 'oe_error_history_med', 'oe_unlocked_badges_med'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Noyau clinique formaté ! Monitor réinitialisé.");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_med', totalPoints);
    localStorage.setItem('oe_high_quiz_med', highScores.quiz);
    localStorage.setItem('oe_high_speak_med', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_med', highScores.timeattack);
    localStorage.setItem('oe_max_streak_med', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_med')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_med')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_med')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_med')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_med')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_med')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_med')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_med')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}