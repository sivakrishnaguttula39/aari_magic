// Aari Magic website interactions

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Add the real WhatsApp number here later.
// India example: 91XXXXXXXXXX
const AARI_MAGIC_WHATSAPP = "91XXXXXXXXXX";

document.querySelectorAll(".whatsapp-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    if (AARI_MAGIC_WHATSAPP.includes("X")) {
      alert("WhatsApp number will be connected after the Aari Magic number is added.");
      return;
    }

    const message = link.dataset.message || "Hi Aari Magic! I would like to place a custom order.";
    const url = `https://wa.me/${AARI_MAGIC_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});
