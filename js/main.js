// ===== MAIN.JS =====
// Initialization and tab switching

let currentLevel = 0;

function init() {
  renderNestingDiagram();
  renderDetail(currentLevel);
  renderTable();
  renderSimulator();
  renderGrammarGrid();

  // Tab switching
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const level = parseInt(tab.dataset.level);
      if (level === currentLevel) return;

      // Update active tab
      tabs.forEach(t => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      currentLevel = level;
      renderDetail(currentLevel);

      // Scroll to detail section
      const section = document.getElementById("detailSection");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Scroll-reveal for table and grammar sections
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "fadeSlide 0.5s ease forwards";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".comparison-section, .simulator-section, .grammar-section").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    observer.observe(el);
  });
}

// Add fadeSlide to global keyframes
const style = document.createElement("style");
style.textContent = `
  @keyframes fadeSlide {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

document.addEventListener("DOMContentLoaded", init);
