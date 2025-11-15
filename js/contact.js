// Contact Form Handling
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm")
  const formMessage = document.getElementById("formMessage")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Get form values
      const name = document.getElementById("name").value
      const email = document.getElementById("email").value
      const subject = document.getElementById("subject").value
      const message = document.getElementById("message").value

      // Basic validation
      if (!name || !email || !subject || !message) {
        showMessage("Please fill in all fields.", "error")
        return
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        showMessage("Please enter a valid email address.", "error")
        return
      }

      // Simulate form submission
      // In a real application, you would send this data to a server
      setTimeout(() => {
        showMessage("Thank you for your message! I'll get back to you soon.", "success")
        contactForm.reset()
      }, 1000)
    })
  }

  function showMessage(text, type) {
    formMessage.textContent = text
    formMessage.className = "form-message " + type

    // Hide message after 5 seconds
    setTimeout(() => {
      formMessage.className = "form-message"
    }, 5000)
  }
})
