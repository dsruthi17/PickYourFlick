// Authentication System
class AuthSystem {
  constructor() {
    this.users = JSON.parse(localStorage.getItem("users")) || [];
    this.currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
    this.initializeAuth();
  }

  initializeAuth() {
    // Create default admin if none exists
    if (!this.users.find((user) => user.type === "admin")) {
      this.users.push({
        id: "admin_1",
        name: "Admin",
        email: "admin@pickyourflick.com",
        password: "admin123",
        type: "admin",
        createdAt: new Date().toISOString(),
      });
      this.saveUsers();
    }

    this.updateUI();
    this.bindEvents();
  }

  bindEvents() {
    const signinForm = document.getElementById("signinForm");
    const signupForm = document.getElementById("signupForm");
    const logoutBtn = document.getElementById("logoutBtn");

    if (signinForm) {
      signinForm.addEventListener("submit", (e) => this.handleSignIn(e));
    }

    if (signupForm) {
      signupForm.addEventListener("submit", (e) => this.handleSignUp(e));
    }

    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => this.handleLogout(e));
    }
  }

  handleSignIn(e) {
    e.preventDefault();
    const email = document.getElementById("signinEmail").value;
    const password = document.getElementById("signinPassword").value;
    const messageDiv = document.getElementById("signinMessage");

    const user = this.users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      this.currentUser = user;
      localStorage.setItem("currentUser", JSON.stringify(user));
      messageDiv.innerHTML =
        '<div class="success-message">Login successful! Redirecting...</div>';

      setTimeout(() => {
        if (user.type === "admin") {
          window.location.href = "admin.html";
        } else {
          window.location.href = "index.html";
        }
      }, 1500);
    } else {
      messageDiv.innerHTML =
        '<div class="error-message">Invalid email or password!</div>';
    }
  }

  handleSignUp(e) {
    e.preventDefault();
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const userType = "user"; // Only allow regular user registration
    const messageDiv = document.getElementById("signupMessage");

    // Validation
    if (password !== confirmPassword) {
      messageDiv.innerHTML =
        '<div class="error-message">Passwords do not match!</div>';
      return;
    }

    if (this.users.find((u) => u.email === email)) {
      messageDiv.innerHTML =
        '<div class="error-message">Email already exists!</div>';
      return;
    }

    // Prevent admin registration through signup form
    if (email.toLowerCase().includes("admin")) {
      messageDiv.innerHTML =
        '<div class="error-message">Admin accounts cannot be created through registration. Please contact system administrator.</div>';
      return;
    }

    // Create new user
    const newUser = {
      id: "user_" + Date.now(),
      name,
      email,
      password,
      type: userType,
      createdAt: new Date().toISOString(),
    };

    this.users.push(newUser);
    this.saveUsers();

    messageDiv.innerHTML =
      '<div class="success-message">Account created successfully! Please sign in.</div>';

    // Switch to sign in tab
    setTimeout(() => {
      showForm("signin");
    }, 1500);
  }

  handleLogout(e) {
    e.preventDefault();
    this.currentUser = null;
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  }

  saveUsers() {
    localStorage.setItem("users", JSON.stringify(this.users));
  }

  updateUI() {
    const userMenu = document.getElementById("userMenu");
    const authLink = document.querySelector('a[href*="auth"], a[href*="log"]');
    const welcomeUser = document.getElementById("welcomeUser");

    if (this.currentUser && userMenu && authLink && welcomeUser) {
      authLink.style.display = "none";
      userMenu.style.display = "block";
      welcomeUser.textContent = `Hello, ${this.currentUser.name}`;

      // Add admin panel link if user is admin
      if (this.currentUser.type === "admin") {
        const adminLink = document.createElement("a");
        adminLink.href = "admin.html";
        adminLink.textContent = "Admin Panel";
        adminLink.style.marginRight = "10px";
        userMenu.insertBefore(adminLink, document.getElementById("logoutBtn"));
      }
    }
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }

  isAdmin() {
    return this.currentUser && this.currentUser.type === "admin";
  }

  getCurrentUser() {
    return this.currentUser;
  }
}

// Form switching function
function showForm(formType) {
  const signinForm = document.getElementById("signinForm");
  const signupForm = document.getElementById("signupForm");
  const tabs = document.querySelectorAll(".auth-tab");

  // Remove active class from all forms and tabs
  signinForm.classList.remove("active");
  signupForm.classList.remove("active");
  tabs.forEach((tab) => tab.classList.remove("active"));

  // Add active class to selected form and tab
  if (formType === "signin") {
    signinForm.classList.add("active");
    tabs[0].classList.add("active");
  } else {
    signupForm.classList.add("active");
    tabs[1].classList.add("active");
  }
}

// Initialize authentication system
const authSystem = new AuthSystem();
