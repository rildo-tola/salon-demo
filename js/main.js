
// ========================================
// ROSEWOOD STUDIO
// MOBILE NAVIGATION, WHATSAPP & YEAR
// ========================================


// ========================================
// 1. MOBILE NAVIGATION
// ========================================

// Find the hamburger button in the HTML.
const menuToggle = document.querySelector("#menuToggle");

// Find the mobile navigation menu.
const siteNav = document.querySelector("#siteNav");


// Only run the navigation code if both elements exist.
if (menuToggle && siteNav) {

  // Function used to close the mobile menu.
  function closeMenu() {

    // Tell the browser and assistive technology
    // that the menu is now closed.
    menuToggle.setAttribute("aria-expanded", "false");

    // Update the accessible button description.
    menuToggle.setAttribute("aria-label", "Open navigation menu");

    // Remove the class that makes the menu visible.
    siteNav.classList.remove("is-open");
  }


  // Listen for clicks on the hamburger button.
  menuToggle.addEventListener("click", () => {

    // Find out whether the menu is currently open.
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    // Change the expanded state to the opposite value.
    menuToggle.setAttribute("aria-expanded", String(!isOpen));

    // Update the button's accessible label.
    menuToggle.setAttribute(
      "aria-label",
      !isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    // Show or hide the navigation menu.
    siteNav.classList.toggle("is-open", !isOpen);

  });


  // Select all links inside the navigation.
  const navLinks = siteNav.querySelectorAll("a");

  // Close the menu when a navigation link is selected.
  navLinks.forEach((link) => {

    link.addEventListener("click", closeMenu);

  });


  // Close the menu when Escape is pressed.
  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
      closeMenu();
    }

  });


  // Close the mobile menu when resizing to desktop.
  window.addEventListener("resize", () => {

    if (window.innerWidth > 760) {
      closeMenu();
    }

  });

}


// ========================================
// 2. CONFIRM THE JAVASCRIPT IS CONNECTED
// (Menu category filter code removed because services are now a simple list.)
// ========================================

console.log("Rosewood Studio demo site is running.");


// ========================================
// 3. WHATSAPP CONTACT
// ========================================

// Keep empty for the demo site.
// When adapting for a real salon, enter an approved WhatsApp number
// using international format with digits only (e.g. 2348012345678).
const salonWhatsAppNumber = "";


// Select every WhatsApp link on the website.
const whatsappLinks = document.querySelectorAll(
  "[data-whatsapp-link]"
);


// Prepare the enquiry message for Rosewood Studio.
const whatsappMessage = encodeURIComponent(
  "Hello Rosewood Studio, I would like to make an enquiry."
);


// Check whether a valid phone number has been configured.
const isValidWhatsAppNumber =
  /^\d{10,15}$/.test(salonWhatsAppNumber);


// Set up every WhatsApp button.
whatsappLinks.forEach((link) => {

  if (isValidWhatsAppNumber) {

    // Build the WhatsApp link using the configured number.
    link.href =
      `https://wa.me/${salonWhatsAppNumber}?text=${whatsappMessage}`;

    // Open WhatsApp in a new tab.
    link.target = "_blank";

    // Prevent the new tab from accessing the original page.
    link.rel = "noopener noreferrer";

    // Make the button available.
    link.removeAttribute("aria-disabled");
    link.removeAttribute("title");

  } else {

    // Keep the link inactive while the number is missing.
    link.href = "#contact";

    // Communicate that the link is not yet available.
    link.setAttribute("aria-disabled", "true");

    link.title =
      "Add an approved WhatsApp number to activate this link.";

    // Prevent visitors from following an unconfigured link.
    link.addEventListener("click", (event) => {

      event.preventDefault();

      console.info(
        "WhatsApp contact has not been configured yet."
      );

    });

  }

});


// ========================================
//  AUTOMATIC COPYRIGHT YEAR
// ========================================

// Find the element displaying the copyright year.
const currentYearElement = document.querySelector("#currentYear");

// Check that the element exists before updating it.
if (currentYearElement) {

  // Get the current year from the visitor's device.
  const currentYear = new Date().getFullYear();

  // Display the year inside the footer.
  currentYearElement.textContent = currentYear;

}

