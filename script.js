/**
 * VidyapurtiGPT / VPT – PROPRIETARY & CONFIDENTIAL
 * Learning DNA™ Test – Full JavaScript Engine
 * © 2025–2030 VidyapurtiGPT / VPT. All Rights Reserved Worldwide.
 * Unauthorized use, copying, or distribution is strictly prohibited.
 */

document.addEventListener("DOMContentLoaded", initTest);

const TOTAL_QUESTIONS = 10;

const questions = [
  {
    q: "When learning something completely new, what works best for you?",
    opts: ["Watching videos or animations", "Listening to explanations", "Reading text and notes", "Doing it hands-on"]
  },
  {
    q: "How fast do you usually grasp new concepts?",
    opts: ["Very fast – I get it in one go", "Fast – 1-2 explanations are enough", "Average pace", "I need multiple examples and time"]
  },
  {
    q: "Which subject excites you the most?",
    opts: ["Physics / Mathematics", "Chemistry", "Biology", "History / Geography / Social Science"]
  },
  {
    q: "You see 10 images for 30 seconds. After 2 minutes, how many do you remember?",
    opts: ["8–10 (Photographic memory)", "5–7 (Good recall)", "3–4 (Average)", "1–2 (I forget fast)"]
  },
  {
    q: "In the last 20 minutes of an exam, what usually happens?",
    opts: ["I perform at my peak", "Normal performance", "I start making silly mistakes", "My mind goes blank under pressure"]
  },
  {
    q: "Do you prefer studying alone or with friends?",
    opts: ["100% alone – no distractions", "With 1-2 close friends", "Group study helps me", "Doesn't matter"]
  },
  {
   #=============================================================================
    q: "Can you study effectively till 2 AM if needed?",
    opts: ["Yes, I’m a night owl", "Yes, but I get tired", "Only sometimes", "No, I crash after 11 PM"]
  },
  {
    q: "How many examples do you need to fully understand a concept?",
    opts: ["One good example is enough", "2–3 examples", "5–7 examples", "10+ or hands-on practice"]
  },
  {
    q: "What is your dream rank/target?",
    opts: ["Top 100 (IIT + AIIMS)", "Top 1000", "Good college (NIT/IIIT)", "Just clear the exam"]
  },
  {
    q: "Why do you study?",
    opts: ["Rank + Money + Success", "Pure love for knowledge", "To make parents proud", "Just for the degree/job"]
  }
];

let currentQuestion = 0;
let answers = [];
let userDNA = {
  visual: 0, auditory: 0, reading: 0, kinesthetic: 0,
  speed: 0, memory: 0, pressure: 0, motivation: 0,
  subject: "", rankGoal: ""
};

function initTest() {
  loadQuestion();
  document.getElementById("totalQ").textContent = TOTAL_QUESTIONS;
  updateProgress();
}

function loadQuestion() {
  if (currentQuestion >= TOTAL_QUESTIONS) {
    calculateDNA();
    showResult();
    return;
  }

  const q = questions[currentQuestion];
  document.getElementById("currentQ").textContent = currentQuestion + 1;
  document.getElementById("questionText").textContent = q.q;
  
  const optionsHTML = q.opts.map((opt, i) => `
    <div class="option" onclick="selectOption(${i})">
      ${opt}
    </div>
  `).join("");

  document.getElementById("optionsContainer").innerHTML = optionsHTML;
  document.getElementById("nextBtn").disabled = true;
  document.getElementById("nextBtn").classList.remove("active");
  updateProgress();
}

function selectOption(choice) {
  // Remove previous selection
  document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
  document.querySelectorAll(".option")[choice].classList.add("selected");

  answers[currentQuestion] = choice;
  document.getElementById("nextBtn").disabled = false;
  document.getElementById("nextBtn").classList.add("active");
}

function nextQuestion() {
  if (answers[currentQuestion] === undefined) return;

  currentQuestion++;
  loadQuestion();
}

function updateProgress() {
  const progress = (currentQuestion / TOTAL_QUESTIONS) * 100;
  document.getElementById("progressBar").style.width = progress + "%";
}

function calculateDNA() {
  const a = answers;

  // Visual / Auditory / Reading / Kinesthetic
  userDNA.visual      = (a[0] === 0 ? 100 : 0) + (a[3] === 0 ? 50 : 0);
  userDNA.auditory    = (a[0] === 1 ? 100 : 0);
  userDNA.reading     = (a[0] === 2 ? 100 : 0);
  userDNA.kinesthetic = (a[0] === 3 ? 100 : 0) + (a[7] === 3 ? 80 : 0);

  // Speed
  userDNA.speed = [100, 75, 50, 25][a[1] || 2];

  // Memory strength
  userDNA.memory = [100, 70, 40, 10][a[3] || 2];

  // Exam pressure handling
  userDNA.pressure = [100, 70, 30, 0][a[4] || 1];

  // Motivation & Goal
  userDNA.motivation = ["Success-Driven", "Knowledge-Driven", "Family-Driven", "Survival-Driven"][a[9] || 1];
  userDNA.rankGoal = ["Top 100", "Top 1000", "Good College", "Clear Exam"][a[8] || 2];
  userDNA.subject = ["Physics/Maths", "Chemistry", "Biology", "Social Science"][a[2] || 0];

  // Determine dominant learning style
  const styles = { visual: userDNA.visual, auditory: userDNA.auditory, reading: userDNA.reading, kinesthetic: userDNA.kinesthetic };
  const dominant = Object.keys(styles).reduce((a, b) => styles[a] > styles[b] ? a : b);
  userDNA.dominantStyle = dominant.charAt(0).toUpperCase() + dominant.slice(1);
}

function showResult() {
  document.getElementById("testArea").classList.add("hidden");
  document.getElementById("resultArea").style.display = "block";

  const resultHTML = `
    <h2>Congratulations! Your Learning DNA™ is Ready 🧬</h2>
    <div style="margin: 30px 0; line-height: 2;">
      <h3>🧠 Dominant Style: <strong style="color:#ff512f">${userDNA.dominantStyle} Learner</strong></h3>
      <h3>⚡ Learning Speed: <strong>${userDNA.speed}/100</strong></h3>
      <h3>🧠 Memory Power: <strong>${userDNA.memory}/100</strong></h3>
      <h3>🔥 Exam Pressure Handling: <strong>${userDNA.pressure}/100</strong></h3>
      <h3>❤️ Favorite Subject: <strong>${userDNA.subject}</strong></h3>
      <h3>🏆 Your Goal: <strong>${userDNA.rankGoal}</strong></h3>
      <h3>💪 Motivation: <strong>${userDNA.motivation}</strong></h3>
    </div>
    <p style="font-size:1.3rem; margin:30px 0;">
      Your personalized study plan, videos, and MCQs are being generated right now...
    </p>
  `;

  document.getElementById("dnaResult").innerHTML = resultHTML;

  // Save to Firebase (uncomment when ready)
  // saveDNAtoFirebase(userDNA);
}

function saveDNAtoFirebase(dna) {
  // Firebase will be added in Step 2
  console.log("DNA saved for user:", dna);
}

// Attach next button
document.getElementById("nextBtn").addEventListener("click", nextQuestion);

// Allow Enter key
document.addEventListener("keypress", e => {
  if (e.key === "Enter" && !document.getElementById("nextBtn").disabled) {
    nextQuestion();
  }
});

// Prevent right-click & dev tools (basic protection)
document.addEventListener("contextmenu", e => e.preventDefault());
document.onkeydown = e => {
  if (e.key === "F12" || (e.ctrlKey && e.shiftKey && e.key === "I")) {
    return false;
  }
};