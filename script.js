
/* =========================================
   AI TECH EXPLORER - JAVASCRIPT
========================================= */


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close mobile menu when a navigation link is clicked

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", function () {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close menu if the screen becomes desktop-sized

window.addEventListener("resize", function () {

    if (window.innerWidth > 680) {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


/* =========================================
   2. AI TOOL CATEGORY FILTER
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");

const toolCards = document.querySelectorAll(".tool-card");

const toolEmpty = document.getElementById("toolEmpty");


function filterTools(category) {

    let visibleCount = 0;

    toolCards.forEach(card => {

        const cardCategory = card.dataset.category;

        const matches =
            category === "all" || cardCategory === category;

        card.hidden = !matches;

        if (matches) {
            visibleCount++;
        }

    });

    if (toolEmpty) {
    toolEmpty.hidden = visibleCount !== 0;
}

    // Update selected filter button

    filterButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.filter === category
        );

    });

}


// Filter button clicks

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterTools(this.dataset.filter);

    });

});


/* =========================================
   3. CATEGORY CARD NAVIGATION
========================================= */

const categoryLinks = document.querySelectorAll(
    "[data-category-link]"
);

categoryLinks.forEach(link => {

    link.addEventListener("click", function () {

        const selectedCategory = this.dataset.categoryLink;

        filterTools(selectedCategory);

    });

});


/* =========================================
   4. WEBSITE SEARCH
========================================= */

const searchForm = document.getElementById("searchForm");

const searchInput = document.getElementById("searchInput");

const searchMessage = document.getElementById("searchMessage");

const articleCards = document.querySelectorAll(".article-card");

const articleEmpty = document.getElementById("articleEmpty");


function searchWebsite(query) {

    const searchTerm = query.trim().toLowerCase();

    let toolCount = 0;

    let articleCount = 0;


    // Search AI tools

    toolCards.forEach(card => {

        const searchableText = (
            card.innerText + " " +
            card.dataset.search + " " +
            card.dataset.category
        ).toLowerCase();

        const matches = searchableText.includes(searchTerm);

        card.hidden = !matches;

        if (matches) {
            toolCount++;
        }

    });


    // Search articles

    articleCards.forEach(card => {

        const searchableText = (
            card.innerText + " " +
            card.dataset.search
        ).toLowerCase();

        const matches = searchableText.includes(searchTerm);

        card.hidden = !matches;

        if (matches) {
            articleCount++;
        }

    });


    // Update empty messages

    toolEmpty.hidden = toolCount !== 0;

    articleEmpty.hidden = articleCount !== 0;


    // Update message

    if (!searchTerm) {

        searchMessage.textContent = "";

        filterTools("all");

        articleCards.forEach(card => {
            card.hidden = false;
        });

        articleEmpty.hidden = true;

        return;

    }


    const totalResults = toolCount + articleCount;

    searchMessage.textContent =
        totalResults + " result(s) found: " +
        toolCount + " AI tools and " +
        articleCount + " articles.";


    // Scroll to results

    document.getElementById("tools").scrollIntoView({
        behavior: "smooth"
    });

}


// Submit search

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    searchWebsite(searchInput.value);

});


// Reset search when input is cleared

searchInput.addEventListener("input", function () {

    if (!this.value.trim()) {

        searchMessage.textContent = "";

        filterTools("all");

        articleCards.forEach(card => {
            card.hidden = false;
        });

        articleEmpty.hidden = true;

    }

});


/* =========================================
   5. NEWSLETTER DEMO
========================================= */

const newsletterForm = document.getElementById("newsletterForm");

const newsletterMessage = document.getElementById(
    "newsletterMessage"
);


newsletterForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const emailInput = this.querySelector("input");

    if (!emailInput.checkValidity()) {

        emailInput.reportValidity();

        return;

    }


    newsletterMessage.textContent =
        "Thanks for your interest! Newsletter registration " +
        "is not connected yet. Please check back soon.";

    emailInput.value = "";

});


/* =========================================
   6. INITIAL WEBSITE STATE
========================================= */

filterTools("all");

console.log("AI Tech Explorer is running successfully!");
