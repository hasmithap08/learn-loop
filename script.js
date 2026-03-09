// SkillCoins calculator (used on skillcoins.html)
function calculate(){
    const ratingInput = document.getElementById("rating");
    if (!ratingInput) return; // safety check
    let rating = parseFloat(ratingInput.value);
    if (isNaN(rating) || rating < 1 || rating > 5) {
        document.getElementById("result").innerHTML = "Please enter a rating between 1 and 5.";
        return;
    }

    let coins;
    if (rating <= 1.9) coins = 2;
    else if (rating <= 2.9) coins = 4;
    else if (rating <= 3.9) coins = 6;
    else if (rating <= 4.4) coins = 8;
    else coins = 12;

    document.getElementById("result").innerHTML =
        "You will earn <b>" + coins + " SkillCoins</b>!";
}

// Initialize Post Profile page behaviour
function initPostPage() {
    const form = document.getElementById("postForm");
    const list = document.getElementById("postedProfiles");
    if (!form || !list) return; // this page doesn't have the form

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const dept = document.getElementById("dept").value.trim();
        const teach = document.getElementById("teach").value.trim();
        const learn = document.getElementById("learn").value.trim();
        const mode = document.getElementById("mode").value;
        const time = document.getElementById("time").value.trim();

        if (!name || !teach || !learn) {
            alert("Please fill at least your name, teach skill and learn skill.");
            return;
        }

        // Create a new profile card
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h4>${name}</h4>
            <p class="muted">${dept || "Student"} • ${mode}</p>
            <p><strong>Teaches:</strong> ${teach}</p>
            <p><strong>Wants to learn:</strong> ${learn}</p>
            <p class="muted">Preferred: ${time || "Flexible"}</p>
        `;

        // Add new card at the beginning of the list
        list.prepend(card);

        // Clear the form
        form.reset();
    });
}

// Run initializers when the page is loaded
document.addEventListener("DOMContentLoaded", function () {
    initPostPage();
});
