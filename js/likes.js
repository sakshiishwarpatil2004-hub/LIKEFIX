
// Select all like buttons
const likeButtons = document.querySelectorAll(".like-btn");

// Attach an event listener to every button
likeButtons.forEach(function(btn) {

    btn.addEventListener("click", function() {

        // Find the article containing this button
        const article = btn.closest(".blog-card");

        // Find only this article's counter
        const countElement = article.querySelector(".like-count");

        // Convert counter text into a number
        let count = Number(countElement.textContent);

        // Check whether this button is already liked
        const isLiked = btn.classList.contains("liked");

        if (isLiked) {

            // Unlike the article
            count = count - 1;

            btn.textContent = "Like";
            btn.classList.remove("liked");

        } else {

            // Like the article
            count = count + 1;

            btn.textContent = "Liked";
            btn.classList.add("liked");

        }

        // Update counter
        countElement.textContent = count;

    });

});
