
// Get HTML elements
const reviewForm = document.getElementById("reviewForm");
const reviewList = document.getElementById("reviewList");
const totalReviews = document.getElementById("totalReviews");
const averageRating = document.getElementById("averageRating");

const searchReview = document.getElementById("searchReview");
const filterRating = document.getElementById("filterRating");

// Load saved reviews
let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

// Display reviews
function displayReviews() {
    const searchText = searchReview.value.toLowerCase();
    const selectedRating = filterRating.value;

    const filteredReviews = reviews
        .map((review, index) => ({ review, index }))
        .filter(({ review }) => {
            const matchesSearch =
                review.customer.toLowerCase().includes(searchText) ||
                review.business.toLowerCase().includes(searchText);

            const matchesRating =
                selectedRating === "all" ||
                review.rating === Number(selectedRating);

            return matchesSearch && matchesRating;
        });

    reviewList.innerHTML = "";

    if (filteredReviews.length === 0) {
        reviewList.textContent = "No reviews found.";
    }

    filteredReviews.forEach(({ review, index }) => {
        const card = document.createElement("div");
        card.className = "review-card";

        const name = document.createElement("h3");
        name.textContent = review.customer;

        const business = document.createElement("p");
        business.textContent = "Business: " + review.business;

        const stars = document.createElement("div");
        stars.className = "stars";
        stars.textContent =
            "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        const comment = document.createElement("p");
        comment.textContent = review.comment;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Review";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteReview(index);
        });

        card.append(name, business, stars, comment, deleteButton);
        reviewList.appendChild(card);
    });

    updateDashboard();
}

// Add new review
reviewForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customer =
        document.getElementById("customerName").value.trim();

    const business =
        document.getElementById("businessName").value.trim();

    const rating =
        Number(document.getElementById("rating").value);

    const comment =
        document.getElementById("comment").value.trim();

    if (!customer || !business || !comment ||
        !Number.isInteger(rating) || rating < 1 || rating > 5) {
        alert("Please fill in all fields correctly.");
        return;
    }

    reviews.push({
        customer,
        business,
        rating,
        comment
    });

    saveReviews();
    reviewForm.reset();

    searchReview.value = "";
    filterRating.value = "all";

    displayReviews();

    alert("Review submitted successfully!");
});

// Delete review
function deleteReview(index) {
    if (confirm("Are you sure you want to delete this review?")) {
        reviews.splice(index, 1);
        saveReviews();
        displayReviews();
    }
}

// Save reviews in browser storage
function saveReviews() {
    localStorage.setItem("reviews", JSON.stringify(reviews));
}

// Update dashboard

function updateDashboard() {
    totalReviews.textContent = reviews.length;

    if (reviews.length === 0) {
        averageRating.textContent = "0";
    } else {
        const total = reviews.reduce(
            (sum, review) => sum + review.rating, 0
        );

        averageRating.textContent =
            (total / reviews.length).toFixed(1) + " / 5";
    }

    // Count reviews for each star rating
    document.getElementById("fiveStar").textContent =
        reviews.filter(review => review.rating === 5).length;

    document.getElementById("fourStar").textContent =
        reviews.filter(review => review.rating === 4).length;

    document.getElementById("threeStar").textContent =
        reviews.filter(review => review.rating === 3).length;

    document.getElementById("twoStar").textContent =
        reviews.filter(review => review.rating === 2).length;

    document.getElementById("oneStar").textContent =
        reviews.filter(review => review.rating === 1).length;
}
