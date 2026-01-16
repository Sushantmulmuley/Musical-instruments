let currentAudio = null;
let currentIcon = null;
let currentContainer = null;

// 🎵 Handle instrument and Yaman card clicks
document.querySelectorAll(".icon, .yaman-icon").forEach(icon => {
  const soundName = icon.getAttribute("data-sound");
  const container = icon.closest(".icon-container") || icon.closest(".yaman-container");

  icon.addEventListener("click", () => {
    if (icon.classList.contains("playing")) {
      stopAudio(icon, container);
    } else {
      if (currentIcon && currentIcon !== icon) {
        stopAudio(currentIcon, currentContainer);
      }
      playAudio(icon, soundName, container);
    }
  });

  // 🎯 3D Parallax Hover Effect
  icon.addEventListener("mousemove", (e) => {
    const rect = icon.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = (-y / 20).toFixed(2);
    const rotateY = (x / 20).toFixed(2);
    icon.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  icon.addEventListener("mouseleave", () => {
    icon.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
});

// 🔊 Play Sound
function playAudio(icon, soundName, container) {
  const audio = new Audio(`sounds/${soundName}.mp3`);
  audio.play();

  icon.classList.add("playing", "rippling");
  if (container) container.classList.add("playing");

  currentAudio = audio;
  currentIcon = icon;
  currentContainer = container;

  setTimeout(() => icon.classList.remove("rippling"), 500);
  createFloatingNotes(icon);

  audio.onended = () => stopAudio(icon, container);
}

// ⏹️ Stop Sound
function stopAudio(icon, container) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }

  icon.classList.remove("playing");
  if (container) container.classList.remove("playing");

  currentAudio = null;
  currentIcon = null;
  currentContainer = null;
}

// 🎶 Floating Note Animation
function createFloatingNotes(icon) {
  const notes = ['🎵', '🎶', '♩', '♪'];
  const note = document.createElement('div');
  note.classList.add('note');
  note.textContent = notes[Math.floor(Math.random() * notes.length)];

  const iconRect = icon.getBoundingClientRect();
  note.style.left = `${iconRect.left + iconRect.width / 2}px`;
  note.style.bottom = '20px';

  document.getElementById('floating-notes').appendChild(note);
  setTimeout(() => note.remove(), 3000);
}

// ✨ Golden Sparkle Trail
document.addEventListener("mousemove", (e) => {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");
  sparkle.style.left = `${e.clientX}px`;
  sparkle.style.top = `${e.clientY}px`;

  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 600);
});
