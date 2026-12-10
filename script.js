/* =========================================================
   SRI MANDIRAM - JAVASCRIPT
   ---------------------------------------------------------
   The functions below make the static homepage interactive.
   Later, these can be connected to your backend/API.
   ========================================================= */


/* ---------------------------------------------------------
   1. SHOW TOAST MESSAGE
   --------------------------------------------------------- */
function showToast(message) {

    // Find the toast element
    const toast = document.getElementById("toast");

    // Put the message inside it
    toast.textContent = message;

    // Show the toast
    toast.classList.add("show");

    // Automatically hide it after 2.5 seconds
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


/* ---------------------------------------------------------
   2. SEARCH TEMPLES
   --------------------------------------------------------- */
function searchTemples() {

    // Read the search values
    const temple = document.getElementById("templeSearch").value.trim();
    const city = document.getElementById("citySelect").value;

    // If no values were selected, show a helpful message
    if (!temple && city === "All Cities") {
        showToast("Please enter a temple or select a city.");
        return;
    }

    // Build a simple search message
    const parts = [];

    if (temple) parts.push(`Temple: ${temple}`);
    if (city !== "All Cities") parts.push(`City: ${city}`);

    // This is where you can later redirect to:
    // /temples?search=...
    showToast("Searching " + parts.join(" | "));
}


/* ---------------------------------------------------------
   3. FAVORITE BUTTON
   --------------------------------------------------------- */
function toggleFavorite(button) {

    // Toggle active class
    button.classList.toggle("active");

    // Change the icon from outline to filled
    const icon = button.querySelector("i");

    if (button.classList.contains("active")) {
        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");

        showToast("Temple added to favorites.");
    } else {
        icon.classList.remove("fa-solid");
        icon.classList.add("fa-regular");

        showToast("Temple removed from favorites.");
    }
}


/* ---------------------------------------------------------
   4. TEMPLE CAROUSEL
   ---------------------------------------------------------
   On smaller screens, this scrolls the temple list.
   On desktop it also gives the arrow buttons a useful
   interaction.
   --------------------------------------------------------- */
function scrollTemples(direction) {

    const grid = document.getElementById("templeGrid");

    // Scroll approximately one card width
    const amount = 300 * direction;

    grid.scrollBy({
        left: amount,
        behavior: "smooth"
    });
}


/* ---------------------------------------------------------
   5. LANGUAGE SELECT
   --------------------------------------------------------- */
document.querySelector(".language-select").addEventListener("change", function () {

    const selectedLanguage = this.value;

    // This is only the front-end demonstration.
    // Later, connect it with your multilingual translation
    // system or backend.
    showToast("Language selected: " + selectedLanguage);
});

/* ---------------------------------------------------------
   6. ACTIVE NAVIGATION & SMOOTH SCROLL ANIMATION
   --------------------------------------------------------- */
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function (event) {
        
        // Find out where the link wants to go (e.g., "#temples")
        const targetId = this.getAttribute("href");

        // Only do the animation if it is pointing to a section on this page (starts with #)
        if (targetId.startsWith("#")) {
            // 1. Stop the browser from instantly jumping
            event.preventDefault();

            // 2. Change the gold underline to the clicked link
            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });
            this.classList.add("active");

            // 3. Find the section and glide to it!
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                // Measure where the section is, minus 100px so the header doesn't cover the title
                const headerOffset = 100;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                // Fire the smooth glide animation
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        }
    });
});


/* ---------------------------------------------------------
   7. STICKY HEADER SCROLL EFFECT
   --------------------------------------------------------- */
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    
    // If scrolled down more than 50 pixels, add the shadow effect
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});         
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.temple-card');
  
  cards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const slug = card.getAttribute('data-slug');
      if (slug) {
        window.location.href = `temple.html?temple=${slug}`;
      }
    });
  });
});