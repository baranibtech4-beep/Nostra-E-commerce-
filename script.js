// ===========================
// SCRIPT.JS - All Interactive Features
// ===========================


// ---- 1. OFFER BAR: Close when "X" is clicked ----

// Find the offer bar and close button
var offerBar = document.getElementById("offer-bar");
var offerCloseBtn = document.getElementById("offer-close");

// Only add the listener if the elements exist on this page
if (offerCloseBtn && offerBar) {
    offerCloseBtn.addEventListener("click", function () {
        // Hide the offer bar
        offerBar.style.display = "none";
    });
}


// ---- 2. SIDE NAVBAR: Open and close the mobile menu ----

var menuToggle = document.getElementById("menu-toggle");
var sideNavbar = document.getElementById("side-navbar");
var sideNavbarClose = document.getElementById("side-navbar-close");

// Open the side navbar when hamburger icon is clicked
if (menuToggle && sideNavbar) {
    menuToggle.addEventListener("click", function () {
        // Slide the navbar into view
        sideNavbar.style.marginLeft = "0px";
    });
}

// Close the side navbar when "X" is clicked
if (sideNavbarClose && sideNavbar) {
    sideNavbarClose.addEventListener("click", function () {
        // Slide the navbar out of view
        sideNavbar.style.marginLeft = "-60%";
    });
}


// ---- 3. IMAGE SLIDER: Navigate between slides ----

var sliderImages = document.getElementById("slider-images");
var sliderLeftBtn = document.getElementById("slider-left");
var sliderRightBtn = document.getElementById("slider-right");

// Keep track of which slide we are on (0, 1, or 2)
var currentSlide = 0;
var totalSlides = 3;

// Move to the next slide when right arrow is clicked
if (sliderRightBtn && sliderImages) {
    sliderRightBtn.addEventListener("click", function () {
        currentSlide = currentSlide + 1;

        // If we go past the last slide, loop back to the first
        if (currentSlide >= totalSlides) {
            currentSlide = 0;
        }

        // Move the images container using CSS transform
        sliderImages.style.transform = "translateX(-" + (currentSlide * 100) + "%)";
    });
}

// Move to the previous slide when left arrow is clicked
if (sliderLeftBtn && sliderImages) {
    sliderLeftBtn.addEventListener("click", function () {
        currentSlide = currentSlide - 1;

        // If we go before the first slide, loop to the last
        if (currentSlide < 0) {
            currentSlide = totalSlides - 1;
        }

        // Move the images container
        sliderImages.style.transform = "translateX(-" + (currentSlide * 100) + "%)";
    });
}


// ---- 4. LIKE BUTTON: Toggle heart icon on click ----

var likeButtons = document.querySelectorAll(".like-btn");

likeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Get the <i> icon element inside the button
        var icon = btn.querySelector("i");

        // Toggle between empty heart and filled red heart
        if (btn.classList.contains("liked")) {
            // Remove the "liked" state
            btn.classList.remove("liked");
            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");
        } else {
            // Add the "liked" state
            btn.classList.add("liked");
            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");
        }
    });
});


// ---- 5. SCROLL REVEAL ANIMATION ----

// Add the "scroll-animate" and "scroll-hidden" classes to sections
// so they animate when scrolled into view
var animatedSections = document.querySelectorAll(
    ".brands-section, .services-section, .new-arrival-section, " +
    ".most-wanted-section, .limited-offer-section, .newsletter-section"
);

// Add classes to each section
animatedSections.forEach(function (section) {
    section.classList.add("scroll-animate");
    section.classList.add("scroll-hidden");
});

// Check if elements are in view and reveal them
function revealOnScroll() {
    var windowHeight = window.innerHeight;

    animatedSections.forEach(function (section) {
        var sectionTop = section.getBoundingClientRect().top;

        // If the section is near the viewport, reveal it
        if (sectionTop < windowHeight - 100) {
            section.classList.remove("scroll-hidden");
        }
    });
}

// Listen for scroll events
window.addEventListener("scroll", revealOnScroll);

// Also run once on page load (in case some sections are already visible)
revealOnScroll();


// ---- 6. COLLECTIONS PAGE: Search and Filter Products ----

var searchInput = document.getElementById("search-input");
var productGrid = document.getElementById("product-grid");
var filterCheckboxes = document.querySelectorAll(".filter-checkbox");

// This function filters products based on search text and checked filters
function filterProducts() {
    // Only run this code on the collections page
    if (!productGrid) return;

    // Get the search text (converted to lowercase for easy comparison)
    var searchText = "";
    if (searchInput) {
        searchText = searchInput.value.toLowerCase();
    }

    // Collect all checked filter values, grouped by their filter type
    var activeFilters = {
        occasion: [],
        color: [],
        arrival: []
    };

    filterCheckboxes.forEach(function (checkbox) {
        if (checkbox.checked) {
            // Figure out which filter group this checkbox belongs to
            var parentGroup = checkbox.closest(".filter-group");
            var groupTitle = parentGroup.querySelector("h3").textContent.toLowerCase();

            if (groupTitle === "occasion") {
                activeFilters.occasion.push(checkbox.value);
            } else if (groupTitle === "colors") {
                activeFilters.color.push(checkbox.value);
            } else if (groupTitle === "arrivals") {
                activeFilters.arrival.push(checkbox.value);
            }
        }
    });

    // Loop through each product card and decide whether to show or hide it
    var productCards = productGrid.querySelectorAll(".product-card");

    productCards.forEach(function (card) {
        var productName = card.getAttribute("data-name");
        var productOccasion = card.getAttribute("data-occasion");
        var productColor = card.getAttribute("data-color");
        var productArrival = card.getAttribute("data-arrival");

        // Check 1: Does the product name match the search text?
        var matchesSearch = productName.includes(searchText);

        // Check 2: Does it match the occasion filter? (if any are checked)
        var matchesOccasion = activeFilters.occasion.length === 0 ||
            activeFilters.occasion.includes(productOccasion);

        // Check 3: Does it match the color filter?
        var matchesColor = activeFilters.color.length === 0 ||
            activeFilters.color.includes(productColor);

        // Check 4: Does it match the arrival filter?
        var matchesArrival = activeFilters.arrival.length === 0 ||
            activeFilters.arrival.includes(productArrival);

        // Show the card only if ALL conditions pass
        if (matchesSearch && matchesOccasion && matchesColor && matchesArrival) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Listen for typing in the search bar
if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

// Listen for checkbox changes
filterCheckboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", filterProducts);
});
