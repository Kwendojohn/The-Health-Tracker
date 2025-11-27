document.addEventListener("DOMContentLoaded", function () {
    // FAQ Toggle Functionality
    function toggleFAQ(element) {
        const answer = element.nextElementSibling;
        const plusIcon = element.querySelector(".plus");
        
        if (answer.style.display === "block") {
            answer.style.display = "none";
            plusIcon.textContent = "+";
        } else {
            answer.style.display = "block";
            plusIcon.textContent = "-";
        }
    }

    // Attach event listeners to all FAQ questions
    document.querySelectorAll(".faq-question").forEach(question => {
        question.addEventListener("click", function () {
            toggleFAQ(this);
        });
    });

    // Smooth Scrolling for Internal Links
    document.querySelectorAll("a[href^='#']").forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 50,
                    behavior: "smooth"
                });
            }
        });
    });
});
