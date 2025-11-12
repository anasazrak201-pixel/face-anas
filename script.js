let currentUser = null;
let posts = JSON.parse(localStorage.getItem("posts")) || [];

function login() {
  const username = document.getElementById("username").value.trim();
  if (!username) return alert("الاسم مطلوب!");
  currentUser = username;
  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("mainSection").classList.remove("hidden");
  showConfetti();
  renderPosts();
}

function logout() {
  currentUser = null;
  document.getElementById("loginSection").classList.remove("hidden");
  document.getElementById("mainSection").classList.add("hidden");
}

function addPost() {
  const text = document.getElementById("postText").value.trim();
  const file = document.getElementById("postImage").files[0];
  if (!text && !file) return alert("اكتب شي حاجة أو زيد صورة!");

  const newPost = {
    id: Date.now(),
    user: currentUser,
    text,
    image: null,
    likes: 0,
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      newPost.image = reader.result;
      saveAndRender(newPost);
    };
    reader.readAsDataURL(file);
  } else {
    saveAndRender(newPost);
  }
}

function saveAndRender(post) {
  posts.unshift(post);
  savePosts();
  renderPosts();
  showConfetti();
  document.getElementById("postText").value = "";
  document.getElementById("postImage").value = "";
}

function toggleLike(id) {
  const post = posts.find(p => p.id === id);
  if (post) {
    post.likes++;
    savePosts();
    renderPosts();
    playSound();
    showConfetti();
  }
}

function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

function renderPosts() {
  const container = document.getElementById("posts");
  container.innerHTML = "";
  posts.forEach(post => {
    const div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `
      <strong>${post.user}</strong>
      <p>${post.text}</p>
      ${post.image ? `<img src="${post.image}" alt="post" />` : ""}
      <p class="like-btn" onclick="toggleLike(${post.id})">❤️ إعجاب (${post.likes})</p>
    `;
    container.appendChild(div);
  });
}

/* 🎉 تأثير الاحتفال */
function showConfetti() {
  const container = document.getElementById("confetti-container");
  for (let i = 0; i < 30; i++) {
    const conf = document.createElement("div");
    conf.className = "confetti";
    conf.style.left = Math.random() * 100 + "%";
    conf.style.setProperty("--hue", Math.random() * 360);
    container.appendChild(conf);
    setTimeout(() => conf.remove(), 3000);
  }
}

/* 🔔 صوت صغير */
function playSound() {
  const audio = new Audio("https://cdn.pixabay.com/audio/2021/08/04/audio_10d4402e1e.mp3");
  audio.play();
}
