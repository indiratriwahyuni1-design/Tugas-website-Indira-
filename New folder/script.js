// =========================
// LOGIN
// =========================
function login() {
    const username = document.getElementById("username").value;
    if (username.trim() === "") return alert("Username tidak boleh kosong!");

    localStorage.setItem("user", username);
    alert("Login berhasil!");
    window.location = "index.html";
}

// Tampilkan username di profil
if (document.getElementById("usernameDisplay")) {
    const user = localStorage.getItem("user");
    document.getElementById("usernameDisplay").innerText = user || "Belum login";
}

// =========================
// POSTING
// =========================
let posts = JSON.parse(localStorage.getItem("posts") || "[]");

function addPost() {
    const user = localStorage.getItem("user");
    if (!user) return alert("Anda harus login untuk posting!");

    const text = document.getElementById("postInput").value;
    if (text.trim() === "") return alert("Post tidak boleh kosong!");

    const newPost = {
        id: Date.now(),
        author: user,
        text: text,
        comments: []
    };

    posts.unshift(newPost);
    localStorage.setItem("posts", JSON.stringify(posts));
    loadPosts();
}

function loadPosts() {
    const container = document.getElementById("postList");
    if (!container) return;

    container.innerHTML = "";

    posts.forEach(post => {
        const postDiv = document.createElement("div");
        postDiv.className = "post";

        postDiv.innerHTML = `
            <p><strong>${post.author}:</strong> ${post.text}</p>
            
            <div class="comment-box">
                <input type="text" placeholder="Tulis komentar" id="comment-${post.id}">
                <button onclick="addComment(${post.id})">Kirim</button>
            </div>

            <div id="comments-${post.id}">
                ${post.comments.map(c => `<div class='comment'><b>${c.user}</b>: ${c.text}</div>`).join("")}
            </div>
        `;

        container.appendChild(postDiv);
    });
}

loadPosts();

// =========================
// KOMENTAR
// =========================
function addComment(postId) {
    const user = localStorage.getItem("user");
    if (!user) return alert("Harus login untuk komentar!");

    const input = document.getElementById(`comment-${postId}`);
    const text = input.value.trim();
    if (!text) return;

    const post = posts.find(p => p.id === postId);
    post.comments.push({ user, text });

    localStorage.setItem("posts", JSON.stringify(posts));
    loadPosts();
}
