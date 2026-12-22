const AUDIO_IDS = [
  "page1Song",
  "page2Song",
  "page3Song",
  "mickeySorryVoice",
  "page4Song",
  "page5Song",
  "page6Song"
];

let isMuted = false;
let currentPage = 1;
const giftState = { g1: false, g2: false, g3: false };

const audioEls = Object.fromEntries(
  AUDIO_IDS.map((id) => [id, document.getElementById(id)])
);

function stopAllAudio(exceptId = null) {
  AUDIO_IDS.forEach((id) => {
    const el = audioEls[id];
    if (!el || id === exceptId) return;
    try {
      el.pause();
      el.currentTime = 0;
    } catch (_) {}
  });
}

function playAudio(id) {
  if (isMuted) return;
  stopAllAudio(id);
  const el = audioEls[id];
  if (!el) return;
  el.play().catch(() => {});
}

function speakLine(text, pitch = 1.2) {
  if (isMuted || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.pitch = pitch;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function goToPage(pageNum) {
  currentPage = pageNum;
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  document.querySelectorAll(".dot").forEach((d) => {
    d.classList.toggle("active", Number(d.dataset.page) === pageNum);
  });
  const target = document.getElementById(`page${pageNum}`);
  if (target) target.classList.add("active");

  playAudio(pageNum === 3 ? "page3Song" : `page${pageNum}Song`);
  spawnPetals(16);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => goToPage(Number(btn.dataset.go)));
});
document.querySelectorAll(".dot").forEach((dot) => {
  dot.addEventListener("click", () => goToPage(Number(dot.dataset.page)));
});

const audioToggle = document.getElementById("audioToggle");
audioToggle.addEventListener("click", () => {
  isMuted = !isMuted;
  audioToggle.textContent = isMuted ? "Sound: OFF" : "Sound: ON";
  if (isMuted) {
    stopAllAudio();
  } else if (document.getElementById("sorryStage").classList.contains("crying")) {
    playAudio("mickeySorryVoice");
  } else {
    playAudio(currentPage === 3 ? "page3Song" : `page${currentPage}Song`);
  }
});

// Page 1
const curtainStage = document.getElementById("curtainStage");
const p1Reveal = document.getElementById("p1Reveal");
curtainStage.addEventListener("click", () => {
  if (curtainStage.classList.contains("open")) return;
  curtainStage.classList.add("bowing");
  playAudio("page1Song");
  setTimeout(() => {
    curtainStage.classList.add("open");
    p1Reveal.hidden = false;
    spawnPetals(24);
  }, 450);
});

// Page 2
document.querySelectorAll(".chip-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".chip-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("chipOutput").textContent = tab.dataset.chip;
  });
});
document.getElementById("bouquetBtn").addEventListener("click", () => spawnPetals(22));
document.getElementById("secretLineBtn").addEventListener("click", () => {
  document.getElementById("secretLine").hidden = false;
});

// Page 3
const sorryStage = document.getElementById("sorryStage");
const sorryStatus = document.getElementById("sorryStatus");
const forgiveFeedback = document.getElementById("forgiveFeedback");
const toPage4Btn = document.getElementById("toPage4Btn");

document.getElementById("envelopeBtn").addEventListener("click", () => {
  document.getElementById("sorryLetter").hidden = false;
});

document.getElementById("noForgiveBtn").addEventListener("click", () => {
  sorryStage.classList.add("squatting", "crying");
  sorryStatus.textContent = "Rone laga... Tu.mp3 sorry-sorry loop chal raha hai till you forgive.";
  forgiveFeedback.textContent = "Please maaf kar do... uthak-baithak jaari hai.";
  playAudio("mickeySorryVoice");
});

document.getElementById("forgiveBtn").addEventListener("click", () => {
  sorryStage.classList.remove("crying");
  sorryStatus.textContent = "Thank you! Chapter IV unlock ho gaya.";
  forgiveFeedback.textContent = "Thnkkuu so much, Pranjal boss!";
  toPage4Btn.disabled = false;
  playAudio("page3Song");
  spawnPetals(22);
});

// Page 4
const creamOverlay = document.getElementById("creamOverlay");
const gangStage = document.getElementById("gangStage");
const cakeSvg = document.getElementById("cakeSvg");
let wishTimer = null;

document.getElementById("wishBtn").addEventListener("click", () => {
  if (wishTimer) clearInterval(wishTimer);
  let count = 5;
  const cd = document.getElementById("wishCountdown");
  cd.textContent = `Wish countdown: ${count}`;
  wishTimer = setInterval(() => {
    count -= 1;
    if (count > 0) {
      cd.textContent = `Wish countdown: ${count}`;
    } else {
      clearInterval(wishTimer);
      wishTimer = null;
      cakeSvg.classList.add("blown");
      gangStage.classList.add("clapping");
      cd.textContent = "Candles blown! Everyone clapping & singing Happy Birthday!";
      document.getElementById("candleState").textContent = "Wish Locked ✨";
      speakLine("Happy Birthday to You!", 1.25);
      spawnPetals(26);
    }
  }, 650);
});

document.getElementById("champagneBtn").addEventListener("click", () => {
  gangStage.classList.add("clapping");
  spawnPetals(30);
});
document.getElementById("cutCakeBtn").addEventListener("click", () => {
  creamOverlay.classList.add("show");
});
creamOverlay.addEventListener("click", () => {
  creamOverlay.classList.remove("show");
});

// Page 5 relay with full Reassurance letter
const giftPanel = document.getElementById("giftPanel");
const gift2Btn = document.getElementById("gift2Btn");
const gift3Btn = document.getElementById("gift3Btn");
const relayMinnie = document.getElementById("relayMinnie");
const relayDoodle = document.getElementById("relayDoodle");

document.getElementById("voiceIntroBtn").addEventListener("click", () => {
  speakLine("Are you ready for a little surprise?", 1.25);
});

function checkFinale() {
  if (giftState.g1 && giftState.g2 && giftState.g3) {
    document.getElementById("page5Finale").hidden = false;
  }
}

document.getElementById("gift1Btn").addEventListener("click", () => {
  giftState.g1 = true;
  gift2Btn.disabled = false;
  gift2Btn.classList.remove("locked");
  giftPanel.hidden = false;
  giftPanel.innerHTML = `
    <strong>Gift I · Reassurance ❤️</strong>
    <div class="badge-row">
      <span class="reassurance-pill">LOW DAYS → YOUR PEAK</span>
      <span class="reassurance-pill">ZERO HESITATION</span>
      <span class="reassurance-pill">ALWAYS IN YOUR CORNER</span>
    </div>
    <p>First of all, I don't know whether you're in the mood to talk or not, but one thing I want you to know is that as long as you want me around, I'll always be here to talk to you. You don't have to force yourself to be okay or pretend to be happy around me.</p>
    <p>Whenever you're at your lowest, I'll try my best to become your peak. I'm assuring you that from this moment onwards, I'll never knowingly do anything that makes you question my intentions or your trust in me. My every step, every action, and every little thing will be transparent to you. You can ask me anything, check anything, anytime and anywhere. I have nothing to hide from you, and I don't care about the surroundings when it comes to your happiness.</p>
    <p>I'll always be ready to say sorry, make things right, and do whatever I can to put a smile back on your face. I can handle your anger, your mood swings, your taunts and even your little nakhre, but honestly, I can't bear seeing you cry.</p>
    <p>And one thing I want you to understand: if you ever feel that I'm becoming a distraction in your life, or if you tell me something that genuinely makes me feel I'm losing my place in your world, I might struggle to control my emotions in that moment. But even then, I'll never stop caring about you.</p>
    <p>No matter how your day goes, whether you feel like talking or staying quiet, remember that you have someone here who genuinely wants to see you happy. You don't have to be perfect, you don't have to explain everything, and you don't have to pretend with me. I'm here. And I'll keep choosing to be here, as long as you want me to.</p>
    <p><em>Your Happiness Matters.</em></p>
  `;
  spawnPetals(20);
  checkFinale();
});

gift2Btn.addEventListener("click", () => {
  if (gift2Btn.disabled) return;
  giftState.g2 = true;
  relayMinnie.classList.remove("hidden-actor");
  relayMinnie.classList.add("active");
  gift3Btn.disabled = false;
  gift3Btn.classList.remove("locked");
  giftPanel.hidden = false;
  giftPanel.innerHTML = `
    <strong>Gift II · A Little Sweetness 🍦☕</strong>
    <p>Minnie joins with Vanilla Ice Cream, Vanilla Coffee, Motichoor Ka Ladoo, Gulab Jamun. "Zyada mat khana meri hari mirch 🤭❤️"</p>
    <button class="gold-btn" id="shareSweetBtn" type="button">Okay, I'll share! 🤭</button>
    <p id="sweetReply"></p>
  `;
  document.getElementById("shareSweetBtn").addEventListener("click", () => {
    document.getElementById("sweetReply").textContent = "Good girl! But I'm still keeping an eye on your sweet cravings.";
  });
  spawnPetals(18);
  checkFinale();
});

gift3Btn.addEventListener("click", () => {
  if (gift3Btn.disabled) return;
  giftState.g3 = true;
  relayDoodle.classList.remove("hidden-actor");
  relayDoodle.classList.add("active");
  giftPanel.hidden = false;
  giftPanel.innerHTML = `<strong>Gift III · Bouquet Full of Love</strong><p>Mickey &amp; Minnie call Doodle with deep red roses, pink roses, lilies, baby's breath, peach &amp; cream blooms. For you, Pranjal boss. ❤️</p>`;
  spawnPetals(24);
  checkFinale();
});

// Page 6 orbiting Nazar ritual
const orbitRing = document.getElementById("orbitRing");
document.getElementById("nazarEnvelopeBtn").addEventListener("click", () => {
  document.getElementById("nazarLetter").hidden = false;
});
document.getElementById("nazarRitualBtn").addEventListener("click", () => {
  orbitRing.classList.add("fast");
  document.getElementById("nazarStatus").textContent = "Mickey 🧿 aur 🪬 ghuma kar ab dono ki nazar utaar raha hai — extra wali bhi. Ab kisi ki nazar nahi lagegi!";
  spawnPetals(22);
});

// Lightweight petals canvas
const canvas = document.getElementById("fxCanvas");
const ctx = canvas.getContext("2d");
let petals = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function spawnPetals(count) {
  const colors = ["#7a1c24", "#9e2a2b", "#d4af37", "#5e191e"];
  const limit = 65;
  for (let i = 0; i < count && petals.length < limit; i += 1) {
    petals.push({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 80,
      r: 4 + Math.random() * 5,
      vy: 1.6 + Math.random() * 2,
      vx: -0.6 + Math.random() * 1.2,
      color: colors[i % colors.length]
    });
  }
}

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  petals = petals.filter((p) => p.y < canvas.height + 24);
  for (let i = 0; i < petals.length; i += 1) {
    const p = petals[i];
    p.x += p.vx;
    p.y += p.vy;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.r * 1.2, p.r * 0.7, p.y * 0.03, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(tick);
}
tick();
