// Pillar tab switcher
const tabs = Array.from(document.querySelectorAll(".pillar-tab"));
const panels = Array.from(document.querySelectorAll(".pillar-panel"));

function selectTab(index, moveFocus = false) {
  tabs.forEach((tab, i) => {
    const isActive = i === index;
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;

    tab.classList.toggle("bg-[#0E0E0E]", isActive);
    tab.classList.toggle("text-white", isActive);
    tab.classList.toggle("bg-white", !isActive);
    tab.classList.toggle("text-[#0E0E0E]", !isActive);
    tab.classList.toggle("hover:bg-[#F4F4F2]", !isActive);

    const num = tab.querySelector(".tab-num");
    const dot = tab.querySelector(".tab-dot");
    num.classList.toggle("text-[#D9381E]", isActive);
    num.classList.toggle("text-[#8A8A85]", !isActive);
    dot.classList.toggle("bg-[#D9381E]", isActive);
    dot.classList.toggle("bg-transparent", !isActive);

    panels[i].classList.toggle("hidden", !isActive);
    panels[i].classList.toggle("grid", isActive);
  });

  if (moveFocus) {
    tabs[index].focus();
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(index));

  tab.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectTab((index + 1) % tabs.length, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectTab((index - 1 + tabs.length) % tabs.length, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(tabs.length - 1, true);
    }
  });
});

// Sync top navbar & mobile links with the matching pillar tab
document.querySelectorAll(".nav-pillar-link").forEach((link) => {
  link.addEventListener("click", () => {
    const tabIndex = Number(link.dataset.navTab);
    if (!Number.isNaN(tabIndex)) {
      selectTab(tabIndex);
    }
  });
});

// Mobile menu drawer toggle
const menuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const iconOpen = document.getElementById("icon-open");
const iconClose = document.getElementById("icon-close");

function toggleMenu(forceClose = false) {
  const isOpen = forceClose ? true : menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  mobileMenu.classList.toggle("hidden", isOpen);
  iconOpen.classList.toggle("hidden", !isOpen);
  iconClose.classList.toggle("hidden", isOpen);
}

menuBtn.addEventListener("click", () => toggleMenu(false));
document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => toggleMenu(true));
});

// Native dialog modal for Trial / Demo / Sign in (stays inside this page)
const modal = document.getElementById("action-modal");
const modalEyebrow = document.getElementById("modal-eyebrow");
const modalTitle = document.getElementById("modal-title");
const modalSubmitBtn = document.getElementById("modal-submit-btn");
const modalForm = document.getElementById("modal-form");
const modalEmail = document.getElementById("modal-email");
const modalSuccess = document.getElementById("modal-success");
const modalSuccessText = document.getElementById("modal-success-text");
const closeModalBtn = document.getElementById("close-modal-btn");

const modalCopy = {
  trial: {
    eyebrow: "30-Day Free Trial",
    title: "Start signing privately.",
    button: "Create encrypted workspace",
    done: "Your zero-knowledge trial invite has been prepared.",
  },
  demo: {
    eyebrow: "Product Walkthrough",
    title: "Book a private demo.",
    button: "Request demo",
    done: "Demo request received. Our team will reach out shortly.",
  },
  signin: {
    eyebrow: "Workspace Access",
    title: "Sign in to BrillSign.",
    button: "Send sign-in link",
    done: "Check your inbox for a one-time encrypted sign-in link.",
  },
};

let activeModalType = "trial";

function openModal(type) {
  activeModalType = modalCopy[type] ? type : "trial";
  const content = modalCopy[activeModalType];

  modalEyebrow.textContent = content.eyebrow;
  modalTitle.textContent = content.title;
  modalSubmitBtn.textContent = content.button;

  modalForm.reset();
  modalForm.classList.remove("hidden");
  modalSuccess.classList.add("hidden");

  modal.showModal();
  modalEmail.focus();
}

document.querySelectorAll(".open-modal-btn").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.modal));
});

closeModalBtn.addEventListener("click", () => modal.close());

// Close dialog when clicking on the outer backdrop
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

modalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  modalForm.classList.add("hidden");
  modalSuccessText.textContent = modalCopy[activeModalType].done;
  modalSuccess.classList.remove("hidden");
});
