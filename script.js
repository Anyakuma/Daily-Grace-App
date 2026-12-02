// ==========================================
// DAILY GRACE - BIBLE INSPIRATION APP
// ==========================================

const bibleVerses = [
    {
        category: "Assurance",
        text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.",
        reference: "Isaiah 41:10",
        reflection: "You are never alone. Whatever you are facing today, remember that God's presence is greater than your fears. His strength is available to you, and His promises remain unshaken.",
        prayer: "Heavenly Father, thank You for being my refuge and strength. Help me to overcome fear and trust completely in Your presence. Let my heart find rest in Your promises today."
    },
    {
        category: "Grace",
        text: "My grace is sufficient for thee: for my strength is made perfect in weakness.",
        reference: "2 Corinthians 12:9",
        reflection: "You do not have to be strong all the time. God's grace meets you where your strength ends. His power is not limited by your weaknesses.",
        prayer: "Lord, teach me to depend on Your grace. When I feel weak, remind me that Your power is working in me. Let Your grace be enough for every situation."
    },
    {
        category: "Faith",
        text: "Now faith is the substance of things hoped for, the evidence of things not seen.",
        reference: "Hebrews 11:1",
        reflection: "Faith means trusting God's promises even when you cannot yet see the outcome. Do not allow what you see today to limit what you believe God can do.",
        prayer: "Father, increase my faith. Help me to trust You beyond what my eyes can see. Give me the courage to believe in Your promises and remain steadfast."
    },
    {
        category: "Hope",
        text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
        reference: "Jeremiah 29:11",
        reflection: "Your present circumstances do not define your future. God has plans that are greater than your present understanding. Keep trusting His timing and direction.",
        prayer: "Father, thank You for the future You have prepared. Give me patience when I do not understand the journey and hope when the road seems uncertain."
    },
    {
        category: "Strength",
        text: "I can do all things through Christ which strengtheneth me.",
        reference: "Philippians 4:13",
        reflection: "Your strength is not determined by your circumstances. Through Christ, you can face challenges, endure difficult seasons and continue moving forward.",
        prayer: "Lord Jesus, strengthen my heart and renew my determination. Help me face today's challenges with confidence in You."
    },
    {
        category: "Love",
        text: "We love him, because he first loved us.",
        reference: "1 John 4:19",
        reflection: "God's love is not something you have to earn. Before you could do anything to deserve it, He loved you. Let that truth shape how you see yourself and others.",
        prayer: "Father, thank You for loving me unconditionally. Help me understand the depth of Your love and extend that same love to everyone I encounter."
    },
    {
        category: "Assurance",
        text: "The LORD is my shepherd; I shall not want.",
        reference: "Psalm 23:1",
        reflection: "God is your shepherd. He knows your needs, understands your journey and faithfully guides you. You can rest in His provision instead of living in fear.",
        prayer: "Lord, lead me today. Help me recognise Your guidance and trust that You know exactly what I need."
    },
    {
        category: "Hope",
        text: "They that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles.",
        reference: "Isaiah 40:31",
        reflection: "Waiting is not wasted when you are trusting God. Even in seasons that seem slow, He is renewing your strength and preparing you for what lies ahead.",
        prayer: "Father, renew my strength as I wait on You. Keep me from discouragement and help me trust Your perfect timing."
    },
    {
        category: "Faith",
        text: "For we walk by faith, not by sight.",
        reference: "2 Corinthians 5:7",
        reflection: "Do not let temporary situations determine your confidence in God. Walk forward believing that He is working, even when the full picture is not yet visible.",
        prayer: "Lord, help me walk by faith every day. Let my confidence in You be greater than my uncertainty about tomorrow."
    },
    {
        category: "Grace",
        text: "Being justified freely by his grace through the redemption that is in Christ Jesus.",
        reference: "Romans 3:24",
        reflection: "You are saved by God's grace, not by your ability to earn His approval. Receive His forgiveness with gratitude and allow His love to transform your life.",
        prayer: "Thank You, Lord, for the gift of grace and redemption through Jesus Christ. Help me live with a grateful heart and extend grace to others."
    },
    {
        category: "Strength",
        text: "God is our refuge and strength, a very present help in trouble.",
        reference: "Psalm 46:1",
        reflection: "When life becomes overwhelming, God remains your safe place. You do not need to carry every burden alone. Turn to Him and find strength in His presence.",
        prayer: "Father, be my refuge today. When challenges arise, remind me that I can depend on You for strength, wisdom and peace."
    },
    {
        category: "Love",
        text: "The LORD hath appeared of old unto me, saying, Yea, I have loved thee with an everlasting love.",
        reference: "Jeremiah 31:3",
        reflection: "God's love is everlasting. It does not disappear when you make mistakes or experience difficult seasons. His love is a constant foundation for your life.",
        prayer: "Father, thank You for Your everlasting love. Let me live confidently in the knowledge that I am loved and valued by You."
    },
    {
        category: "Assurance",
        text: "And we know that all things work together for good to them that love God, to them who are the called according to his purpose.",
        reference: "Romans 8:28",
        reflection: "Not everything that happens is good, but God can work through every situation for good according to His purpose. Trust Him through the process.",
        prayer: "Lord, help me trust Your purpose even when I cannot understand my circumstances. Turn every experience into an opportunity for growth and deeper faith."
    },
    {
        category: "Hope",
        text: "Rejoicing in hope; patient in tribulation; continuing instant in prayer.",
        reference: "Romans 12:12",
        reflection: "Let hope keep your heart alive. Remain patient through difficulties and maintain your connection with God through prayer. Your difficult season does not have to destroy your joy.",
        prayer: "Heavenly Father, fill me with hope and teach me patience. Keep my heart connected to You through every season."
    },
    {
        category: "Faith",
        text: "With God all things are possible.",
        reference: "Matthew 19:26",
        reflection: "Never limit God's ability to work beyond your expectations. What appears impossible to you is not beyond His power. Keep your faith alive.",
        prayer: "Father, expand my faith and help me trust Your limitless power. May I never allow fear or doubt to become greater than my confidence in You."
    },
    {
        category: "Strength",
        text: "Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.",
        reference: "Joshua 1:9",
        reflection: "Courage does not mean the absence of fear. It means moving forward with confidence because God is with you. Face this day knowing that His presence goes before you.",
        prayer: "Lord, give me courage to face everything ahead. Let Your presence guide my decisions and give me confidence in every step I take."
    },
    {
        category: "Grace",
        text: "The LORD is merciful and gracious, slow to anger, and plenteous in mercy.",
        reference: "Psalm 103:8",
        reflection: "God is compassionate and merciful. His character is not defined by anger but by abundant mercy. Come to Him with an open heart and receive His grace.",
        prayer: "Merciful Father, thank You for Your compassion. Help me grow in Your grace and reflect Your kindness in my daily life."
    },
    {
        category: "Assurance",
        text: "Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you.",
        reference: "John 14:27",
        reflection: "The peace Jesus gives is deeper than a trouble-free life. It is a peace that can remain in your heart even when circumstances are uncertain.",
        prayer: "Jesus, fill my heart with Your peace. Quiet every anxious thought and help me rest in Your presence."
    }
];

// DOM elements
const verseText = document.getElementById("verseText");
const verseReference = document.getElementById("verseReference");
const verseCategory = document.getElementById("verseCategory");
const reflectionText = document.getElementById("reflectionText");
const prayerText = document.getElementById("prayerText");
const todayDate = document.getElementById("todayDate");
const favoriteBtn = document.getElementById("favoriteBtn");
const verseList = document.getElementById("verseList");
const favoritesList = document.getElementById("favoritesList");
const toast = document.getElementById("toast");

let currentVerse = null;
let favorites = [];

try {
    const storedFavorites = JSON.parse(
        localStorage.getItem("dailyGraceFavorites") || "[]"
    );
    favorites = Array.isArray(storedFavorites) ? storedFavorites : [];
} catch {
    favorites = [];
}

// Choose a stable verse for each calendar day.
function getTodayIndex() {
    const today = new Date();
    const dateNumber = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    ) / 86400000;

    return Math.floor(dateNumber) % bibleVerses.length;
}

function displayDate() {
    todayDate.textContent = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function loadDailyVerse() {
    currentVerse = bibleVerses[getTodayIndex()];
    verseText.textContent = currentVerse.text;
    verseReference.textContent = currentVerse.reference + " (KJV)";
    verseCategory.textContent = currentVerse.category.toUpperCase();
    reflectionText.textContent = currentVerse.reflection;
    prayerText.textContent = currentVerse.prayer;
    updateFavoriteButton();
    displayDate();
}

// Favourites
function saveFavorites() {
    localStorage.setItem("dailyGraceFavorites", JSON.stringify(favorites));
}

function updateFavoriteButton() {
    if (!currentVerse) return;
    const isSaved = favorites.includes(currentVerse.reference);
    favoriteBtn.textContent = isSaved ? "♥" : "♡";
    favoriteBtn.classList.toggle("saved", isSaved);
    favoriteBtn.setAttribute(
        "aria-label",
        isSaved ? "Remove favourite" : "Save favourite"
    );
}

favoriteBtn.addEventListener("click", () => {
    const reference = currentVerse.reference;

    if (favorites.includes(reference)) {
        favorites = favorites.filter(item => item !== reference);
        showToast("Verse removed from favourites");
    } else {
        favorites.push(reference);
        showToast("Verse saved to favourites ♥");
    }

    saveFavorites();
    updateFavoriteButton();
    renderFavorites();
});

function renderFavorites() {
    favoritesList.innerHTML = "";

    if (favorites.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-message";
        empty.textContent = "Your favourite verses will appear here.";
        favoritesList.appendChild(empty);
        return;
    }

    favorites.forEach(reference => {
        const verse = bibleVerses.find(item => item.reference === reference);
        if (verse) favoritesList.appendChild(createVerseCard(verse));
    });
}

// Reusable verse cards
function createVerseCard(verse) {
    const card = document.createElement("div");
    card.className = "verse-item";

    const category = document.createElement("small");
    category.textContent = verse.category.toUpperCase();

    const text = document.createElement("p");
    text.textContent = '"' + verse.text + '"';

    const reference = document.createElement("strong");
    reference.textContent = verse.reference;

    const saveButton = document.createElement("button");
    const saved = favorites.includes(verse.reference);
    saveButton.textContent = saved ? "♥" : "♡";
    saveButton.setAttribute(
        "aria-label",
        saved ? "Remove favourite" : "Save favourite"
    );

    saveButton.addEventListener("click", () => {
        if (favorites.includes(verse.reference)) {
            favorites = favorites.filter(item => item !== verse.reference);
            showToast("Verse removed");
        } else {
            favorites.push(verse.reference);
            showToast("Verse saved ♥");
        }

        saveFavorites();
        renderFavorites();

        const activeCategory = document.querySelector(
            ".category-btn.active"
        )?.dataset.category || "All";

        renderVerses(activeCategory);
        updateFavoriteButton();
    });

    card.append(category, text, reference, saveButton);
    return card;
}

// Category filtering
function renderVerses(category = "All") {
    verseList.innerHTML = "";

    const filtered = category === "All"
        ? bibleVerses
        : bibleVerses.filter(verse => verse.category === category);

    filtered.forEach(verse => {
        verseList.appendChild(createVerseCard(verse));
    });
}

document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".category-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        renderVerses(button.dataset.category);
    });
});

// Share the daily verse
document.getElementById("shareBtn").addEventListener("click", async () => {
    const shareText =
        `"${currentVerse.text}"\n\n` +
        `— ${currentVerse.reference} (KJV)\n\n` +
        "Daily Grace | A word for your soul.";

    try {
        if (navigator.share) {
            await navigator.share({
                title: "Daily Bible Verse",
                text: shareText
            });
        } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(shareText);
            showToast("Verse copied to clipboard!");
        } else {
            showToast("Sharing is not supported in this browser.");
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            showToast("Unable to share this verse.");
        }
    }
});

// Theme preference
const themeToggle = document.getElementById("themeToggle");

function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeToggle.textContent = isDark ? "☀" : "☾";
    localStorage.setItem("dailyGraceTheme", isDark ? "dark" : "light");
}

themeToggle.addEventListener("click", () => {
    applyTheme(!document.body.classList.contains("dark"));
});

// Small feedback message
let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Start the app
function initializeApp() {
    const savedTheme = localStorage.getItem("dailyGraceTheme");
    applyTheme(savedTheme === "dark");
    loadDailyVerse();
    renderVerses();
    renderFavorites();
}

initializeApp();

// ==========================================
// FIVE EXPANDED FEATURES
// ==========================================

// 1. A complete 365-day Bible reading plan (all 1,189 chapters).
const bibleBookChapters = [
  ["Genesis",50],["Exodus",40],["Leviticus",27],["Numbers",36],["Deuteronomy",34],
  ["Joshua",24],["Judges",21],["Ruth",4],["1 Samuel",31],["2 Samuel",24],
  ["1 Kings",22],["2 Kings",25],["1 Chronicles",29],["2 Chronicles",36],["Ezra",10],
  ["Nehemiah",13],["Esther",10],["Job",42],["Psalms",150],["Proverbs",31],
  ["Ecclesiastes",12],["Song of Solomon",8],["Isaiah",66],["Jeremiah",52],["Lamentations",5],
  ["Ezekiel",48],["Daniel",12],["Hosea",14],["Joel",3],["Amos",9],["Obadiah",1],
  ["Jonah",4],["Micah",7],["Nahum",3],["Habakkuk",3],["Zephaniah",3],["Haggai",2],
  ["Zechariah",14],["Malachi",4],["Matthew",28],["Mark",16],["Luke",24],["John",21],
  ["Acts",28],["Romans",16],["1 Corinthians",16],["2 Corinthians",13],["Galatians",6],
  ["Ephesians",6],["Philippians",4],["Colossians",4],["1 Thessalonians",5],
  ["2 Thessalonians",3],["1 Timothy",6],["2 Timothy",4],["Titus",3],["Philemon",1],
  ["Hebrews",13],["James",5],["1 Peter",5],["2 Peter",3],["1 John",5],["2 John",1],
  ["3 John",1],["Jude",1],["Revelation",22]
];
const chapterSequence = [];
bibleBookChapters.forEach(([book, count]) => {
  for (let chapter = 1; chapter <= count; chapter++) chapterSequence.push(`${book} ${chapter}`);
});
const readingPlan = [];
let chapterCursor = 0;
for (let day = 0; day < 365; day++) {
  const chaptersToday = day < 94 ? 4 : 3; // 94 x 4 + 271 x 3 = 1,189 chapters.
  const todayChapters = chapterSequence.slice(chapterCursor, chapterCursor + chaptersToday);
  chapterCursor += chaptersToday;
  readingPlan.push(todayChapters);
}
function getDayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  return Math.floor((date - start) / 86400000) - 1;
}
function getReadingKey() { return `dailyGraceReadings_${new Date().getFullYear()}`; }
function getCompletedReadings() {
  try { const value = JSON.parse(localStorage.getItem(getReadingKey()) || "[]"); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function renderReadingPlan() {
  const dayIndex = Math.min(364, Math.max(0, getDayOfYear()));
  const completed = getCompletedReadings();
  const chapters = readingPlan[dayIndex];
  document.getElementById("readingDay").textContent = `Day ${dayIndex + 1} of 365`;
  document.getElementById("readingReferences").textContent = formatChapterRange(chapters);
  document.getElementById("readingCount").textContent = `${completed.length} / 365`;
  const percent = Math.round(completed.length / 365 * 100);
  document.getElementById("readingProgressText").textContent = `${percent}% completed`;
  document.getElementById("readingProgressBar").style.width = `${percent}%`;
  const done = completed.includes(dayIndex);
  const button = document.getElementById("completeReadingBtn");
  button.textContent = done ? "Completed ✓ — undo" : "Mark reading complete";
  document.getElementById("readingStatus").textContent = done ? "Today's reading is complete. Well done." : "Your journey through the Bible, one day at a time.";
}
function formatChapterRange(chapters) {
  if (!chapters.length) return "Reading plan complete";
  const first = chapters[0], last = chapters[chapters.length - 1];
  const firstMatch = first.match(/^(.*) (\d+)$/), lastMatch = last.match(/^(.*) (\d+)$/);
  if (firstMatch[1] === lastMatch[1]) return `${firstMatch[1]} ${firstMatch[2]}–${lastMatch[2]}`;
  return chapters.join(" · ");
}
document.getElementById("completeReadingBtn").addEventListener("click", () => {
  const dayIndex = Math.min(364, Math.max(0, getDayOfYear()));
  let completed = getCompletedReadings();
  completed = completed.includes(dayIndex) ? completed.filter(day => day !== dayIndex) : [...completed, dayIndex];
  localStorage.setItem(getReadingKey(), JSON.stringify(completed));
  renderReadingPlan();
});

// 2. Morning and evening devotional prompts.
const devotionalContent = {
  morning: {
    kicker: "BEGIN WITH GRATITUDE", title: "Meet the day with grace.",
    body: "Before the day becomes busy, be still. Give thanks for a new beginning and place your plans, conversations, and decisions in God's hands.",
    prompt: "What is one thing you are trusting God with today?"
  },
  evening: {
    kicker: "END THE DAY IN PEACE", title: "Release the day to God.",
    body: "Take a breath. Give thanks for the ways you were carried today, release what you could not control, and rest in the assurance of God's care.",
    prompt: "Where did you notice God's goodness today? What can you surrender tonight?"
  }
};
function setDevotional(period) {
  const content = devotionalContent[period];
  document.querySelectorAll(".devotional-tab").forEach(button => button.classList.toggle("active", button.dataset.period === period));
  document.getElementById("devotionalKicker").textContent = content.kicker;
  document.getElementById("devotionalTitle").textContent = content.title;
  document.getElementById("devotionalBody").textContent = content.body;
  document.getElementById("devotionalPrompt").textContent = content.prompt;
}
document.querySelectorAll(".devotional-tab").forEach(button => button.addEventListener("click", () => setDevotional(button.dataset.period)));
setDevotional(new Date().getHours() < 17 ? "morning" : "evening");

// 3. Voice Scripture via the browser's built-in speech engine.
document.getElementById("listenBtn").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) { showToast("Voice reading is not supported in this browser."); return; }
  window.speechSynthesis.cancel();
  const spokenVerse = new SpeechSynthesisUtterance(`${currentVerse.text}. ${currentVerse.reference}. King James Version.`);
  spokenVerse.rate = 0.9;
  window.speechSynthesis.speak(spokenVerse);
});
document.getElementById("stopListenBtn").addEventListener("click", () => {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
});

// 4. Faith reminders. Browser notifications are checked while this page is open.
function reminderSettings() {
  try { return JSON.parse(localStorage.getItem("dailyGraceReminders") || "{}"); }
  catch { return {}; }
}
function checkFaithReminders() {
  const settings = reminderSettings();
  if (!settings.enabled || !("Notification" in window) || Notification.permission !== "granted") return;
  const now = new Date();
  const currentTime = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
  const today = now.toISOString().slice(0,10);
  ["morning", "evening"].forEach(period => {
    if (settings[period] === currentTime && settings[`${period}Sent`] !== today) {
      new Notification(period === "morning" ? "A moment with Daily Grace" : "End your day in peace", {
        body: period === "morning" ? "Take a moment for Scripture, gratitude, and prayer." : "Pause, reflect, and place the day in God's hands."
      });
      settings[`${period}Sent`] = today;
      localStorage.setItem("dailyGraceReminders", JSON.stringify(settings));
    }
  });
}
document.getElementById("enableRemindersBtn").addEventListener("click", async () => {
  const status = document.getElementById("reminderStatus");
  if (!("Notification" in window)) { status.textContent = "Notifications are not supported by this browser."; return; }
  const permission = await Notification.requestPermission();
  if (permission !== "granted") { status.textContent = "Notification permission was not granted. You can change this in browser settings."; return; }
  const settings = {
    enabled: true,
    morning: document.getElementById("morningReminder").value,
    evening: document.getElementById("eveningReminder").value
  };
  localStorage.setItem("dailyGraceReminders", JSON.stringify(settings));
  status.textContent = "Reminders enabled. Keep Daily Grace open in your browser for reminders to appear.";
  showToast("Faith reminders enabled");
});
setInterval(checkFaithReminders, 30000);

// 5. Private prayer journal stored only in this browser on this device.
function getJournalEntries() {
  try { const entries = JSON.parse(localStorage.getItem("dailyGraceJournal") || "[]"); return Array.isArray(entries) ? entries : []; }
  catch { return []; }
}
function renderJournal() {
  const container = document.getElementById("journalEntries");
  const entries = getJournalEntries();
  container.innerHTML = "";
  if (!entries.length) { container.innerHTML = '<p class="empty-message">Your saved entries will appear here on this device.</p>'; return; }
  entries.slice().reverse().forEach(entry => {
    const card = document.createElement("article"); card.className = "journal-entry";
    const date = document.createElement("small"); date.textContent = entry.date;
    const body = document.createElement("p"); body.textContent = entry.text;
    card.append(date, body); container.appendChild(card);
  });
}
document.getElementById("saveJournalBtn").addEventListener("click", () => {
  const field = document.getElementById("journalEntry");
  const value = field.value.trim();
  if (!value) { document.getElementById("journalStatus").textContent = "Write a few words before saving."; return; }
  const entries = getJournalEntries();
  entries.push({ text: value, date: new Date().toLocaleString() });
  localStorage.setItem("dailyGraceJournal", JSON.stringify(entries));
  field.value = "";
  document.getElementById("journalStatus").textContent = "Entry saved on this device.";
  renderJournal();
});

// Initialise the new features alongside the original app.
renderReadingPlan();
renderJournal();
