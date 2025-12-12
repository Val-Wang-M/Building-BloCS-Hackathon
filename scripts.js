
const reels = document.querySelectorAll(".reel, .ai-reel");
const container = document.querySelector(".reels-container");
let isModalOpen = false;

const reelComments = [
  [
    { text: "this is toe tickling 😭", secondsAgo: 4020 },
    { text: "lmao", secondsAgo: 3950 },
    { text: "ts is so peak", secondsAgo: 3880 }
  ],
  [
    { text: "astronomically toe tickling", secondsAgo: 41 },
    { text: "nah this crazy", secondsAgo: 55 }
  ],
  [
    { text: "WHY IS THIS LOWKEY FIRE", secondsAgo: 120 },
    { text: "bro cooked fr", secondsAgo: 300 }
  ],
  [
    { text: "gen z core 💀", secondsAgo: 78 },
    { text: "this healed me", secondsAgo: 180 }
  ],
  [
    { text: "im crying", secondsAgo: 22 },
    { text: "no thoughts just vibes", secondsAgo: 90 }
  ],
  [
    { text: "this so peak it hurts", secondsAgo: 65 }
  ]
];



const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const reel = entry.target;
    const video = reel.querySelector("video");

    if (entry.isIntersecting) {
      video.play();

      anime({
        targets: reel,
        opacity: [0, 1],
        translateY: [40, 0],
        duration: 500,
        easing: "easeOutExpo"
      });

    } else {
      video.pause();
    }
  });
}, { threshold: 0.6 });

reels.forEach(reel => observer.observe(reel));









document.querySelectorAll("video").forEach(video => {
  video.addEventListener("click", () => {
    video.paused ? video.play() : video.pause();
  });
});

document.querySelectorAll(".like-btn").forEach(btn => {
  let liked = false;
  const countEl = btn.querySelector(".like-count");

  btn.addEventListener("click", e => {
    e.stopPropagation(); // VERY important

    liked = !liked;
    btn.classList.toggle("active", liked);

    let count = parseInt(countEl.textContent, 10);
    countEl.textContent = liked ? count + 1 : count - 1;
  });
});



reels.forEach(reel => {

  let lastClick = 0;

  const heart = document.createElement("div");
  heart.classList.add("heart-animation");
  heart.innerHTML = "❤️";
  reel.appendChild(heart);

  reel.addEventListener("click", e => {
  if (isModalOpen) return; 
  const now = Date.now();

  if (now - lastClick < 250) {
    const rect = reel.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.opacity = 1;
    heart.style.transform = "translate(-50%, -50%) scale(0)";

    anime({
      targets: heart,
      scale: [0, 1.7],
      opacity: [1, 0],
      duration: 420,
      easing: "easeOutExpo"
    });


    const likeBtn = reel.querySelector(".like-btn");
    if (likeBtn && !likeBtn.classList.contains("active")) {
      likeBtn.dispatchEvent(new Event("click"));
    }
  }

  lastClick = now;
});
});

function timeAgo(seconds) {
  if (seconds < 60) return `${seconds} seconds ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
  return `${Math.floor(seconds / 3600)} hours ago`;
}


document.querySelectorAll(".comment-btn").forEach((btn, index) => {
  const countEl = btn.querySelector(".icon-label");
  const count = reelComments[index]?.length || 0;
  countEl.textContent = count;
});

document.querySelectorAll(".comment-btn").forEach((btn, index) => {
  btn.addEventListener("click", e => {
    e.stopPropagation();

    activeReel = index;
    commentList.innerHTML = "";

    const comments = reelComments[index] || [];

    comments.forEach(c => {
      const item = document.createElement("div");
      item.className = "comment-item";

      item.innerHTML = `
        <strong>@user</strong> ${c.text}
        <div style="font-size:11px; opacity:0.6; margin-top:2px;">
          ${timeAgo(c.secondsAgo)}
        </div>
      `;

      commentList.appendChild(item);
    });

    openModal(commentModal);
  });
});



document.querySelectorAll(".share-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    anime({
      targets: btn.querySelector(".icon"),
      translateX: [0, 8],
      opacity: [1, 0.6],
      duration: 120,
      easing: "easeOutQuad",
      direction: "alternate"
    });

    alert("📤 Share popup would open here (desktop version)");
  });
});

function openModal(modal) {
  isModalOpen = true;
  modal.classList.add("active");

  anime({
    targets: modal.querySelector(".modal-content"),
    opacity: [0, 1],
    scale: [0.8, 1],
    duration: 320,
    easing: "easeOutExpo"
  });


  setTimeout(() => {
    commentInput?.focus();
  }, 350);
}

function closeModal(modal) {
  isModalOpen = false;

  anime({
    targets: modal.querySelector(".modal-content"),
    opacity: [1, 0],
    scale: [1, 0.8],
    duration: 220,
    easing: "easeInCubic",
    complete: () => modal.classList.remove("active")
  });
}


const commentModal = document.getElementById("commentModal");
const commentList = document.querySelector(".comment-list");
const commentInput = document.getElementById("commentInput");
const postCommentBtn = document.getElementById("postComment");

let activeReel = null;


document.querySelectorAll(".comment-btn").forEach((btn, index) => {
  btn.addEventListener("click", () => {
    activeReel = index;
    openModal(commentModal);
  });
});

commentModal.addEventListener("click", e => {
  if (e.target === commentModal) closeModal(commentModal);
});

let commentNum = 0
postCommentBtn.addEventListener("click", () => {
  const text = commentInput.value.trim();
  if (!text) return;

  const item = document.createElement("div");
  item.classList.add("comment-item");
  item.textContent = text;

  commentList.appendChild(item);
  commentInput.value = "";
  if (activeReel !== null) {
    reelComments[activeReel].push({ text: text, secondsAgo: 0 });
  }
  const countEl = document.querySelectorAll(".comment-btn")[activeReel].querySelector(".icon-label");
  countEl.textContent = parseInt(countEl.textContent, 10) + 1;
});

commentInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault(); 

    const text = commentInput.value.trim();
    if (!text) return;

    const item = document.createElement("div");
    item.classList.add("comment-item");
    item.textContent = text;

    commentList.appendChild(item);
    commentInput.value = "";

    if (activeReel !== null) {
      
      reelComments[activeReel].push({ text: text, secondsAgo: 0 });

   
      const countEl = document.querySelectorAll(".comment-btn")[activeReel].querySelector(".icon-label");
      countEl.textContent = parseInt(countEl.textContent, 10) + 1;
    }
  }
});


const shareModal = document.getElementById("shareModal");


document.querySelectorAll(".share-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    openModal(shareModal);
  });
});


shareModal.addEventListener("click", e => {
  if (e.target === shareModal) closeModal(shareModal);
});
