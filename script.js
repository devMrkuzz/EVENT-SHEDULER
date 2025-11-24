
const ADMIN_CREDENTIALS = {
    email: "admin_sorsu@edu.ph",
    password: "admin123",
  }
  
  const registeredStudents = JSON.parse(localStorage.getItem("registeredStudents")) || []
  let currentUserType = null
  
  // MODAL FUNCTIONS

  function openAuthModal(userType) {
    currentUserType = userType
    const modal = document.getElementById("authModal")
    const modalTitle = document.getElementById("modalTitle")
    const studentTabs = document.getElementById("studentTabs")
  
    if (userType === "admin") {
      modalTitle.textContent = "Admin Login"
      studentTabs.style.display = "none"
      showForm("login")
    } else {
      modalTitle.textContent = "Student Access"
      studentTabs.style.display = "flex"
      showForm("login")
    }
  
    modal.style.display = "block"
    document.body.style.overflow = "hidden"
  }
  
  function closeAuthModal() {
    const modal = document.getElementById("authModal")
    modal.style.display = "none"
    document.body.style.overflow = "auto"
    clearForms()
  }
  
  function showForm(formType) {
    const loginForm = document.getElementById("loginForm")
    const registerForm = document.getElementById("registerForm")
  
    if (formType === "login") {
      loginForm.style.display = "flex"
      registerForm.style.display = "none"
      document.querySelectorAll(".tab-button").forEach((btn, idx) => {
        idx === 0 ? btn.classList.add("active") : btn.classList.remove("active")
      })
    } else {
      loginForm.style.display = "none"
      registerForm.style.display = "flex"
      document.querySelectorAll(".tab-button").forEach((btn, idx) => {
        idx === 1 ? btn.classList.add("active") : btn.classList.remove("active")
      })
    }
  }
  
  function switchTab(tabName) {
    showForm(tabName)
  }
  
  function clearForms() {
    document.getElementById("loginForm").reset()
    document.getElementById("registerForm").reset()
  }
  
  // NOTIFICATION FUNCTIONS
  
  function showNotification(type, title, message) {
    const modal = document.getElementById("notificationModal")
    const content = document.getElementById("notificationContent")
    const icon = document.getElementById("notificationIcon")
    const titleElement = document.getElementById("notificationTitle")
    const messageElement = document.getElementById("notificationMessage")
    const btn = content.querySelector(".notification-btn")
  
    // Set icon and colors based on type
    if (type === "success") {
      icon.textContent = "✓"
      icon.style.color = "#10b981"
      content.className = "notification-content success"
      btn.className = "notification-btn success"
    } else if (type === "error") {
      icon.textContent = "✕"
      icon.style.color = "#ef4444"
      content.className = "notification-content error"
      btn.className = "notification-btn error"
    } else {
      icon.textContent = "ℹ️"
      icon.style.color = "#8B1538"
      content.className = "notification-content"
      btn.className = "notification-btn"
    }
  
    titleElement.textContent = title
    messageElement.textContent = message
    modal.style.display = "block"
    document.body.style.overflow = "hidden"
  }
  
  function closeNotification() {
    const modal = document.getElementById("notificationModal")
    modal.style.display = "none"
    document.body.style.overflow = "auto"
  }
  
  // AUTHENTICATION HANDLERS
  
  function handleLogin(event) {
    event.preventDefault()
  
    const email = document.getElementById("loginEmail").value
    const password = document.getElementById("loginPassword").value
  
    // Admin Login Validation
    if (currentUserType === "admin") {
      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        showNotification("success", "Login Successful", "Welcome Admin! Redirecting to admin dashboard...")
        setTimeout(() => {
          closeAuthModal()
          closeNotification()
        }, 2000)
      }else {
        showNotification("error", "Login Failed", "Invalid admin credentials. Please check your email and password.")
      }
    }
    // Student Login Validation
    else {
      if (!email.endsWith("@edu.ph")) {
        showNotification("error", "Invalid Email", "Student email must end with @edu.ph")
        return
      }
  
      const student = registeredStudents.find((s) => s.email === email && s.password === password)
  
      if (student) {
        showNotification("success", `Welcome, ${student.name}!`, "Redirecting to your student dashboard...")
        setTimeout(() => {
          closeAuthModal()
          closeNotification()
        }, 2000)
      } else {
        showNotification(
          "error",
          "Login Failed",
          "Invalid email or password. Please try again or register as a new student.",
        )
      }
    }
  }
  
  function handleRegister(event) {
    event.preventDefault()
  
    const name = document.getElementById("registerName").value
    const email = document.getElementById("registerEmail").value
    const password = document.getElementById("registerPassword").value
    const confirm = document.getElementById("registerConfirm").value
  
    // Validation
    if (!email.endsWith("@edu.ph")) {
      showNotification("error", "Invalid Email", "Email must end with @edu.ph domain")
      return
    }
  
    if (password !== confirm) {
      showNotification("error", "Password Mismatch", "Passwords do not match. Please try again.")
      return
    }
  
    if (password.length < 6) {
      showNotification("error", "Weak Password", "Password must be at least 6 characters long.")
      return
    }
  
    // Check if email already exists
    if (registeredStudents.some((s) => s.email === email)) {
      showNotification(
        "error",
        "Email Already Registered",
        "This email is already registered. Please login or use a different email.",
      )
      return
    }
  
    // Register new student
    const newStudent = { name, email, password }
    registeredStudents.push(newStudent)
    localStorage.setItem("registeredStudents", JSON.stringify(registeredStudents))
  
    showNotification(
      "success",
      "Registration Successful",
      `Welcome, ${name}! Your account has been created. You can now login.`,
    )
  
    setTimeout(() => {
      closeNotification()
      clearForms()
      switchTab("login")
      document.getElementById("loginEmail").value = email
      document.getElementById("loginEmail").focus()
    }, 2500)
  }

  window.onclick = (event) => {
    const authModal = document.getElementById("authModal")
    const notificationModal = document.getElementById("notificationModal")
  
    if (event.target === authModal) {
      closeAuthModal()
    }
    if (event.target === notificationModal) {
      closeNotification()
    }
  }
  
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const notificationModal = document.getElementById("notificationModal")
      if (notificationModal.style.display === "block") {
        closeNotification()
      } else {
        closeAuthModal()
      }
    }
  })
  