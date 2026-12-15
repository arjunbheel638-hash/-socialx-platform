const initialPosts = [
  {
    id: 1,
    author: "Arjun Rana",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
    time: "2h",
    text: "Good Morning Everyone! ☀️ Have a Great Day 😊",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900&auto=format&fit=crop",
    likes: 12000,
    comments: 521,
    shares: 324,
    liked: false
  },
  {
    id: 2,
    author: "Tech World",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=100&h=100&fit=crop",
    time: "4h",
    text: "AI tools and modern web apps are transforming how creators build digital platforms in 2026! 🚀",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop",
    likes: 4320,
    comments: 189,
    shares: 94,
    liked: false
  }
];

let posts = [...initialPosts];

const postsContainer = document.getElementById("postsContainer");
const postTextInput = document.getElementById("postTextInput");
const postImageInput = document.getElementById("postImageInput");
const imageInputWrap = document.getElementById("imageInputWrap");
const publishPostBtn = document.getElementById("publishPostBtn");
const photoActionBtn = document.getElementById("photoActionBtn");
const searchInput = document.getElementById("searchInput");

function formatCount(num) {
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return num;
}

function renderPosts(filterText = "") {
  postsContainer.innerHTML = "";
  const filtered = posts.filter(
    (p) =>
      p.text.toLowerCase().includes(filterText.toLowerCase()) ||
      p.author.toLowerCase().includes(filterText.toLowerCase())
  );

  filtered.forEach((post) => {
    const postEl = document.createElement("article");
    postEl.className = "card";
    postEl.innerHTML = `
      <div class="post-header">
        <div class="post-user">
          <img src="${post.avatar}" alt="${post.author}" class="avatar-md" />
          <div>
            <h4>${post.author} ${post.verified ? '<i class="fa-solid fa-circle-check verified"></i>' : ""}</h4>
            <span class="post-meta">${post.time} • <i class="fa-solid fa-earth-americas"></i></span>
          </div>
        </div>
        <i class="fa-solid fa-ellipsis" style="color:#9ca3af; cursor:pointer;"></i>
      </div>
      <p class="post-text">${post.text}</p>
      ${post.image ? `<img src="${post.image}" alt="Post media" class="post-img" />` : ""}
      <div class="post-stats">
        <span>👍❤️😮 ${formatCount(post.likes)}</span>
        <span>${post.comments} Comments • ${post.shares} Shares</span>
      </div>
      <div class="post-buttons">
        <button class="post-btn ${post.liked ? "liked" : ""}" onclick="toggleLike(${post.id})">
          <i class="fa-${post.liked ? "solid" : "regular"} fa-thumbs-up"></i> Like
        </button>
        <button class="post-btn" onclick="focusComment(${post.id})">
          <i class="fa-regular fa-comment"></i> Comment
        </button>
        <button class="post-btn" onclick="sharePost(${post.id})">
          <i class="fa-solid fa-share"></i> Share
        </button>
      </div>
      <div class="comment-box">
        <input type="text" id="comment-${post.id}" placeholder="Write a comment and press Enter..." onkeydown="addComment(event, ${post.id})" />
      </div>
    `;
    postsContainer.appendChild(postEl);
  });
}

function toggleLike(id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;
  post.liked = !post.liked;
  post.likes += post.liked ? 1 : -1;
  renderPosts(searchInput.value);
}

function focusComment(id) {
  const input = document.getElementById(`comment-${id}`);
  if (input) input.focus();
}

function addComment(event, id) {
  if (event.key === "Enter" && event.target.value.trim() !== "") {
    const post = posts.find((p) => p.id === id);
    if (post) {
      post.comments += 1;
      event.target.value = "";
      renderPosts(searchInput.value);
    }
  }
}

function sharePost(id) {
  const post = posts.find((p) => p.id === id);
  if (post) {
    post.shares += 1;
    renderPosts(searchInput.value);
  }
}

photoActionBtn.addEventListener("click", () => {
  imageInputWrap.classList.toggle("hidden");
});

publishPostBtn.addEventListener("click", () => {
  const text = postTextInput.value.trim();
  const image = postImageInput.value.trim();
  if (!text && !image) return;

  const newPost = {
    id: Date.now(),
    author: "Arjun Rana",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
    time: "Just now",
    text: text,
    image: image,
    likes: 1,
    comments: 0,
    shares: 0,
    liked: true
  };

  posts.unshift(newPost);
  postTextInput.value = "";
  postImageInput.value = "";
  imageInputWrap.classList.add("hidden");
  renderPosts(searchInput.value);
});

searchInput.addEventListener("input", (e) => {
  renderPosts(e.target.value);
});

function handleFriendRequest(btn, action) {
  const infoBox = btn.closest(".request-info");
  infoBox.querySelector(".request-btns").innerHTML =
    action === "confirmed"
      ? `<span style="color:#22c55e; font-size:13px; font-weight:600;">Request Confirmed ✓</span>`
      : `<span style="color:#9ca3af; font-size:13px;">Request Removed</span>`;
}

function toggleJoin(btn) {
  btn.classList.toggle("joined");
  btn.textContent = btn.classList.contains("joined") ? "Joined ✓" : "Join";
}

document.querySelectorAll(".menu-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".menu-item").forEach((el) => el.classList.remove("active"));
    item.classList.add("active");
  });
});

document.querySelectorAll(".nav-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".nav-tab").forEach((el) => el.classList.remove("active"));
    tab.classList.add("active");
  });
});

document.getElementById("notifBtn").addEventListener("click", () => {
  document.getElementById("notifBadge").style.display = "none";
});

renderPosts();
