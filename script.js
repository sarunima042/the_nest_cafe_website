// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("nav-open");
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("nav-open"));
  });
}

// Display the current year in the footer
document.querySelectorAll(".year").forEach((item) => {
  item.textContent = new Date().getFullYear();
});

// Send reservation details as a WhatsApp message.
// The café must reply to confirm the reservation.
const reservationForm = document.getElementById("reservationForm");
if (reservationForm) {
  const dateInput = document.getElementById("visitDate");
  if (dateInput) {
    const today = new Date();
    const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
      .toISOString().split("T")[0];
    dateInput.min = localDate;
  }

  reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!reservationForm.reportValidity()) return;

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const guests = document.getElementById("guestCount").value;
    const date = document.getElementById("visitDate").value;
    const time = document.getElementById("visitTime").value;
    const notes = document.getElementById("extraNotes").value.trim();

    const message = [
      "Hello The Nest Cafe & Bar! I would like to request a table reservation.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Guests: ${guests}`,
      `Date: ${date}`,
      `Time: ${time}`,
      notes ? `Additional note: ${notes}` : ""
    ].filter(Boolean).join("\n");

    const whatsappURL = "https://wa.me/918800750332?text=" + encodeURIComponent(message);
    window.open(whatsappURL, "_blank", "noopener");
  });
}
