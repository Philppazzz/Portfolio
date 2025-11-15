// Mobile Menu Toggle
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle")
  const sidebar = document.getElementById("sidebar")

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
      sidebar.classList.toggle("active")
    })

    // Close sidebar when clicking outside on mobile
    document.addEventListener("click", (event) => {
      const isClickInsideSidebar = sidebar.contains(event.target)
      const isClickOnToggle = menuToggle.contains(event.target)

      if (!isClickInsideSidebar && !isClickOnToggle && sidebar.classList.contains("active")) {
        sidebar.classList.remove("active")
      }
    })

    // Close sidebar when clicking on a nav link on mobile
    const navLinks = sidebar.querySelectorAll(".main-nav a")
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
          sidebar.classList.remove("active")
        }
      })
    })
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Animate skill bars on scroll
  const observerOptions = {
    threshold: 0.5,
    rootMargin: "0px 0px -100px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const skillBars = entry.target.querySelectorAll(".skill-progress")
        skillBars.forEach((bar) => {
          const width = bar.style.width
          bar.style.width = "0%"
          setTimeout(() => {
            bar.style.width = width
          }, 100)
        })
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  const skillsSection = document.querySelector(".skills-grid")
  if (skillsSection) {
    observer.observe(skillsSection)
  }

  // Add active class to current page in navigation
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  const navLinks = document.querySelectorAll(".main-nav a")

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href")
    if (linkPage === currentPage) {
      link.classList.add("active")
    }
  })
})

// Add scroll effect to header
let lastScroll = 0
window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  // Add shadow to sidebar on scroll
  const sidebar = document.getElementById("sidebar")
  if (currentScroll > 50) {
    sidebar.style.boxShadow = "2px 0 10px rgba(0, 0, 0, 0.3)"
  } else {
    sidebar.style.boxShadow = "none"
  }

  lastScroll = currentScroll
})
