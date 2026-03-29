
// LOGIN VALIDATION


const loginForm = document.querySelector("form");

if (document.getElementById("username")) {

    const username = document.getElementById("username");
    const password = document.getElementById("password");

    const usernameError = document.getElementById("usernameError");
    const passwordError = document.getElementById("passwordError");

    loginForm.addEventListener("submit", function(e){

        let valid = true;

        usernameError.textContent = "";
        passwordError.textContent = "";

        if(username.value.trim() === ""){
            usernameError.textContent = "Username is required";
            username.style.border = "2px solid red";
            valid = false;
        } else {
            username.style.border = "2px solid green";
        }

        if(password.value.trim() === ""){
            passwordError.textContent = "Password is required";
            password.style.border = "2px solid red";
            valid = false;
        } else if(password.value.length < 6){
            passwordError.textContent = "Minimum 6 characters";
            password.style.border = "2px solid red";
            valid = false;
        } else {
            password.style.border = "2px solid green";
        }

        if(valid){
            localStorage.setItem("isLoggedIn", "true");
            alert("Login Successful!");
            window.location.href = "dashboard.html";
        }

        e.preventDefault();
    });
}



// REGISTER VALIDATION


const registerForm = document.getElementById("registerForm");

if (registerForm) {

    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");

    registerForm.addEventListener("submit", function(e){

        let valid = true;

        nameError.textContent = "";
        emailError.textContent = "";
        passwordError.textContent = "";
        confirmPasswordError.textContent = "";

        if(fullname.value.trim() === ""){
            nameError.textContent = "Full name required";
            fullname.style.border = "2px solid red";
            valid = false;
        } else {
            fullname.style.border = "2px solid green";
        }

        if(email.value.trim() === ""){
            emailError.textContent = "Email required";
            email.style.border = "2px solid red";
            valid = false;
        } else if(!email.value.includes("@")){
            emailError.textContent = "Invalid email";
            email.style.border = "2px solid red";
            valid = false;
        } else {
            email.style.border = "2px solid green";
        }

        if(password.value.length < 6){
            passwordError.textContent = "Minimum 6 characters";
            password.style.border = "2px solid red";
            valid = false;
        } else {
            password.style.border = "2px solid green";
        }

        if(confirmPassword.value !== password.value){
            confirmPasswordError.textContent = "Passwords do not match";
            confirmPassword.style.border = "2px solid red";
            valid = false;
        } else {
            confirmPassword.style.border = "2px solid green";
        }

        if(valid){
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("userName", fullname.value);

            alert("Registration Successful!");
            window.location.href = "dashboard.html";
        }

        e.preventDefault();
    });
}



const currentUser = localStorage.getItem("currentUser"); // e.g. email string

//  HELPERS — close modal on backdrop click

function enableBackdropClose(modalEl, innerEl) {
  modalEl.addEventListener("click", function (e) {
    // If the click target is the dark backdrop (not the inner box), close
    if (!innerEl.contains(e.target)) {
      modalEl.style.display = "none";
    }
  });
}


//  PROFILE MODAL

const profileModal   = document.getElementById("profileModal");
const profileContent = document.querySelector(".profile-content");
const closeProfile   = document.getElementById("closeProfile");

document.getElementById("openProfile").onclick = () => profileModal.style.display = "flex";
closeProfile.onclick = () => profileModal.style.display = "none";
enableBackdropClose(profileModal, profileContent);   // ← FIX 1

const previewImage = document.getElementById("previewImage");
const photoInput   = document.getElementById("profilePhoto");

photoInput.onchange = function () {
  const file   = this.files[0];
  const reader = new FileReader();
  reader.onload = e => (previewImage.src = e.target.result);
  reader.readAsDataURL(file);
};

document.getElementById("profileForm").onsubmit = function (e) {
  e.preventDefault();
  localStorage.setItem("profileName",  document.getElementById("fullName").value);
  localStorage.setItem("profileField", document.getElementById("techField").value);
  localStorage.setItem("profileBio",   document.getElementById("bio").value);
  localStorage.setItem("profilePhoto", previewImage.src);
  loadProfile();
  profileModal.style.display = "none";
};

function loadProfile() {
  document.getElementById("displayName").textContent  = localStorage.getItem("profileName")  || "Your Name";
  document.getElementById("displayField").textContent = localStorage.getItem("profileField") || "Tech Field";
  document.getElementById("displayBio").textContent   = localStorage.getItem("profileBio")   || "";
  document.getElementById("displayPhoto").src         = localStorage.getItem("profilePhoto") || "https://via.placeholder.com/120";
}
loadProfile();

//  LOGOUT
const logoutBtn = document.getElementById("logoutBtn");
const logoutModal = document.getElementById("logoutModal");
const confirmLogout = document.getElementById("confirmLogout");
const cancelLogout = document.getElementById("cancelLogout");

// Open modal
logoutBtn.onclick = () => {
    logoutModal.style.display = "flex";
};

// Cancel logout
cancelLogout.onclick = () => {
    logoutModal.style.display = "none";
};

// Confirm logout
confirmLogout.onclick = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
};

// Close when clicking outside
logoutModal.addEventListener("click", (e) => {
    if (e.target === logoutModal) {
        logoutModal.style.display = "none";
    }
});

//  MESSAGING

const messagesModal   = document.getElementById("messagesModal");
const messagesContent = document.querySelector(".messages-content");
const closeMessages   = document.getElementById("closeMessages");
const chatBox         = document.getElementById("chatBox");
const messageInput    = document.getElementById("messageInput");
const sendBtn         = document.getElementById("sendMessageBtn");
const recipientSelect = document.getElementById("recipientSelect");
const noUsersMsg      = document.getElementById("noUsersMsg");

// Open messages modal
document.getElementById("openMessages").onclick = () => {
  messagesModal.style.display = "flex";
  buildRecipientList();
  loadMessages();
};

closeMessages.onclick = () => (messagesModal.style.display = "none");
enableBackdropClose(messagesModal, messagesContent);   // ← FIX 1

// ── Build recipient dropdown from users in localStorage ──
// Expects localStorage "users" = [{email, ...}, ...]
function buildRecipientList() {
  const users    = JSON.parse(localStorage.getItem("users")) || [];
  const others   = users.filter(u => u.email !== currentUser);

  if (others.length === 0) {
    recipientSelect.style.display = "none";
    noUsersMsg.style.display      = "block";
    return;
  }

  noUsersMsg.style.display      = "none";
  recipientSelect.style.display = "block";
  // Rebuild options
  recipientSelect.innerHTML = "";
  others.forEach(u => {
    const opt   = document.createElement("option");
    opt.value   = u.email;
    opt.textContent = u.name ? `${u.name} (${u.email})` : u.email;
    recipientSelect.appendChild(opt);
  });

  // Reload messages when recipient changes
  recipientSelect.onchange = loadMessages;
}

// ── Get currently selected recipient ──
function getRecipient() {
  return recipientSelect.value || null;   // null when no other users
}

// ── Send a message ──                     
function sendMessage() {
  const text      = messageInput.value.trim();
  const recipient = getRecipient();

  if (!text)      return;
  if (!recipient) { alert("No recipient to send to."); return; }

  const message = {
    sender:   currentUser,
    receiver: recipient,
    text:     text,
    time:     Date.now()
  };

  const messages = JSON.parse(localStorage.getItem("messages")) || [];
  messages.push(message);
  localStorage.setItem("messages", JSON.stringify(messages));

  messageInput.value = "";
  loadMessages();
}

// ── Render conversation ──
function loadMessages() {
  chatBox.innerHTML = "";
  const recipient = getRecipient();
  if (!recipient) return;

  const messages = JSON.parse(localStorage.getItem("messages")) || [];

  const conversation = messages.filter(
    msg =>
      (msg.sender === currentUser  && msg.receiver === recipient) ||
      (msg.sender === recipient    && msg.receiver === currentUser)
  );

  conversation.forEach(msg => {
    const div = document.createElement("div");
    div.classList.add("message", msg.sender === currentUser ? "sent" : "received");
    div.textContent = msg.text;
    chatBox.appendChild(div);
  });

  chatBox.scrollTop = chatBox.scrollHeight;
}

// ── Wire up send button & Enter key ──
sendBtn.addEventListener("click", sendMessage); 
messageInput.addEventListener("keypress", e => {
  if (e.key === "Enter") sendMessage();
});