
/* =====================================
   DEV-DETECTIVE
   GitHub REST API Integration
===================================== */


/* =====================================
   1. DOM ELEMENTS
===================================== */

const searchForm = document.getElementById("search-form");
const usernameInput = document.getElementById("username");
const searchButton = document.getElementById("search-btn");

const profileStatus = document.getElementById("profile-status");
const profileContainer = document.getElementById("profile-container");

const repositoriesSection =
    document.getElementById("repositories-section");

const repositoriesContainer =
    document.getElementById("repositories-container");

const battleToggle = document.getElementById("battle-toggle");
const battleContainer = document.getElementById("battle-container");
const battleForm = document.getElementById("battle-form");
const battleStatus = document.getElementById("battle-status");
const battleResults = document.getElementById("battle-results");


/* =====================================
   2. API CONFIGURATION
===================================== */

const API_BASE = "https://api.github.com/users";


/* =====================================
   3. HELPER FUNCTIONS
===================================== */

// Escape API-provided text before placing it in HTML.

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// Convert API date into readable format.

function formatDate(dateString) {

    if (!dateString) {
        return "Not available";
    }

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "Not available";
    }

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC"
    });
}


// Validate website URL before displaying it.

function getSafeWebsite(url) {

    if (!url) {
        return null;
    }

    try {
        const website = new URL(
            url.startsWith("http") ? url : `https://${url}`
        );

        if (!["http:", "https:"].includes(website.protocol)) {
            return null;
        }

        return website.href;

    } catch {
        return null;
    }
}


// Display status messages.

function showStatus(element, message, type = "") {

    element.textContent = message;
    element.className = `status ${type}`;
}


/* =====================================
   4. FETCH USER PROFILE
===================================== */

async function fetchUser(username) {

    const response = await fetch(
        `${API_BASE}/${encodeURIComponent(username)}`
    );

    if (!response.ok) {

        if (response.status === 404) {
            throw new Error("USER_NOT_FOUND");
        }

        if (response.status === 403) {
            throw new Error("API_LIMIT");
        }

        throw new Error("API_ERROR");
    }

    const user = await response.json();

    return user;
}


/* =====================================
   5. FETCH ALL PUBLIC REPOSITORIES
===================================== */

async function fetchRepositories(reposURL) {

    const allRepositories = [];

    let page = 1;

    while (true) {

        const separator = reposURL.includes("?") ? "&" : "?";

        const response = await fetch(
            `${reposURL}${separator}per_page=100&sort=updated&direction=desc&page=${page}`
        );

        if (!response.ok) {
            throw new Error(
                response.status === 403 ? "API_LIMIT" : "API_ERROR"
            );
        }

        const repositories = await response.json();

        allRepositories.push(...repositories);

        if (repositories.length < 100) {
            break;
        }

        page++;
    }

    return allRepositories;
}


/* =====================================
   6. DISPLAY USER PROFILE
===================================== */

function displayProfile(user) {

    const website = getSafeWebsite(user.blog);

    profileContainer.innerHTML = `

        <div class="profile-card">

            <img
                src="${escapeHTML(user.avatar_url)}"
                alt="${escapeHTML(user.login)}"
                class="profile-avatar"
            >

            <div class="profile-info">

                <h2>${escapeHTML(user.name || user.login)}</h2>

                <p class="username-text">
                    @${escapeHTML(user.login)}
                </p>

                <p class="bio">
                    ${escapeHTML(user.bio || "No bio available")}
                </p>

                <p>
                    <strong>Joined:</strong>
                    ${formatDate(user.created_at)}
                </p>

                <p>
                    <strong>Portfolio:</strong>
                    ${
                        website
                        ? `<a href="${escapeHTML(website)}"
                              target="_blank"
                              rel="noopener noreferrer">
                              Visit Website
                           </a>`
                        : "Not available"
                    }
                </p>

                <p>
                    <strong>Public Repositories:</strong>
                    ${user.public_repos}
                </p>

                <p>
                    <strong>Followers:</strong>
                    ${user.followers}
                </p>

            </div>

        </div>
    `;
}


/* =====================================
   7. DISPLAY LATEST 5 REPOSITORIES
===================================== */

function displayRepositories(repositories) {

    repositoriesContainer.innerHTML = "";

    if (repositories.length === 0) {

        repositoriesContainer.innerHTML =
            "<p>No public repositories found.</p>";

        return;
    }

    // Sort repositories by last updated date.

    const latestRepositories = [...repositories]
        .sort((a, b) =>
            new Date(b.updated_at) - new Date(a.updated_at)
        )
        .slice(0, 5);


    latestRepositories.forEach(repo => {

        const safeRepoURL = getSafeWebsite(repo.html_url);

        const repoCard = document.createElement("div");

        repoCard.className = "repo-card";

        repoCard.innerHTML = `

            <h3>
                ${
                    safeRepoURL
                    ? `<a href="${escapeHTML(safeRepoURL)}"
                          target="_blank"
                          rel="noopener noreferrer">
                          ${escapeHTML(repo.name)}
                       </a>`
                    : escapeHTML(repo.name)
                }
            </h3>

            <p>
                ${escapeHTML(
                    repo.description || "No description available"
                )}
            </p>

            <div class="repo-details">

                <span>
                    ⭐ ${repo.stargazers_count}
                </span>

                <span>
                    ${escapeHTML(repo.language || "Not specified")}
                </span>

                <span>
                    Updated: ${formatDate(repo.updated_at)}
                </span>

            </div>
        `;

        repositoriesContainer.appendChild(repoCard);
    });
}


/* =====================================
   8. SEARCH GITHUB USER
===================================== */

searchForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const username = usernameInput.value.trim();

    if (!username) {
        showStatus(profileStatus, "Please enter a username.", "error");
        return;
    }

    // Clear previous results.

    profileContainer.innerHTML = "";
    repositoriesContainer.innerHTML = "";

    repositoriesSection.hidden = true;

    // Loading state.

    searchButton.disabled = true;

    showStatus(profileStatus, "Loading profile...");

    try {

        // First API request: User details.

        const user = await fetchUser(username);

        // Display profile.

        displayProfile(user);

        showStatus(profileStatus, "Profile loaded successfully.", "success");

        repositoriesSection.hidden = false;

        // Second API request: Repositories.

        showStatus(profileStatus, "Loading repositories...");

        const repositories = await fetchRepositories(user.repos_url);

        displayRepositories(repositories);

        showStatus(profileStatus, "Profile and repositories loaded.", "success");

    } catch (error) {

        profileContainer.innerHTML = "";
        repositoriesContainer.innerHTML = "";
        repositoriesSection.hidden = true;

        if (error.message === "USER_NOT_FOUND") {

            showStatus(
                profileStatus,
                "User Not Found! Please check the username.",
                "error"
            );

        } else if (error.message === "API_LIMIT") {

            showStatus(
                profileStatus,
                "GitHub API rate limit exceeded. Please try again later.",
                "error"
            );

        } else {

            showStatus(
                profileStatus,
                "Something went wrong. Please try again.",
                "error"
            );
        }

        console.error(error);

    } finally {

        searchButton.disabled = false;
    }
});


/* =====================================
   9. ENABLE / DISABLE BATTLE MODE
===================================== */

battleToggle.addEventListener("click", function() {

    const isHidden = battleContainer.hidden;

    battleContainer.hidden = !isHidden;

    battleToggle.textContent = isHidden
        ? "Disable Battle Mode"
        : "Enable Battle Mode";

});


/* =====================================
   10. CALCULATE TOTAL REPOSITORY STARS
===================================== */

function calculateTotalStars(repositories) {

    return repositories.reduce((total, repo) => {

        return total + repo.stargazers_count;

    }, 0);
}


/* =====================================
   11. GET USER AND REPOSITORIES
   FOR BATTLE MODE
===================================== */

async function getDeveloperData(username) {

    // Get profile first.

    const user = await fetchUser(username);

    // Get repositories using repos_url.

    const repositories = await fetchRepositories(user.repos_url);

    // Calculate total stars.

    const totalStars = calculateTotalStars(repositories);

    return {
        user,
        repositories,
        totalStars
    };
}


/* =====================================
   12. DISPLAY BATTLE RESULTS
===================================== */

function displayBattleResults(playerOne, playerTwo) {

    battleResults.innerHTML = "";

    let playerOneResult = "";
    let playerTwoResult = "";

    let playerOneClass = "";
    let playerTwoClass = "";

    if (playerOne.totalStars > playerTwo.totalStars) {

        playerOneResult = "WINNER";
        playerTwoResult = "LOSER";

        playerOneClass = "winner";
        playerTwoClass = "loser";

    } else if (playerTwo.totalStars > playerOne.totalStars) {

        playerOneResult = "LOSER";
        playerTwoResult = "WINNER";

        playerOneClass = "loser";
        playerTwoClass = "winner";

    } else {

        playerOneResult = "DRAW";
        playerTwoResult = "DRAW";

        playerOneClass = "";
        playerTwoClass = "";
    }


    const players = [
        {
            data: playerOne,
            result: playerOneResult,
            className: playerOneClass
        },
        {
            data: playerTwo,
            result: playerTwoResult,
            className: playerTwoClass
        }
    ];


    players.forEach(player => {

        const card = document.createElement("div");

        card.className = `battle-card ${player.className}`;

        card.innerHTML = `

            <img
                src="${escapeHTML(player.data.user.avatar_url)}"
                alt="${escapeHTML(player.data.user.login)}"
            >

            <h3>
                ${escapeHTML(player.data.user.login)}
            </h3>

            <p class="star-count">
                ⭐ ${player.data.totalStars.toLocaleString()}
            </p>

            <p class="result-label">
                ${player.result}
            </p>

        `;

        battleResults.appendChild(card);
    });
}


/* =====================================
   13. BATTLE MODE USING PROMISE.ALL
===================================== */

battleForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const usernameOne =
        document.getElementById("player-one").value.trim();

    const usernameTwo =
        document.getElementById("player-two").value.trim();

    if (!usernameOne || !usernameTwo) {

        showStatus(
            battleStatus,
            "Please enter both usernames.",
            "error"
        );

        return;
    }

    if (usernameOne.toLowerCase() === usernameTwo.toLowerCase()) {

        showStatus(
            battleStatus,
            "Please enter two different usernames.",
            "error"
        );

        return;
    }

    battleResults.innerHTML = "";

    showStatus(
        battleStatus,
        "Fetching both developers. Please wait..."
    );

    const compareButton =
        battleForm.querySelector("button");

    compareButton.disabled = true;

    try {

        // Fetch both developers simultaneously.

        const [playerOne, playerTwo] = await Promise.all([

            getDeveloperData(usernameOne),

            getDeveloperData(usernameTwo)

        ]);

        // Display comparison.

        displayBattleResults(playerOne, playerTwo);

        showStatus(
            battleStatus,
            "Battle completed successfully!",
            "success"
        );

    } catch (error) {

        battleResults.innerHTML = "";

        if (error.message === "USER_NOT_FOUND") {

            showStatus(
                battleStatus,
                "One or both GitHub usernames were not found.",
                "error"
            );

        } else if (error.message === "API_LIMIT") {

            showStatus(
                battleStatus,
                "GitHub API rate limit exceeded. Try again later.",
                "error"
            );

        } else {

            showStatus(
                battleStatus,
                "Unable to compare developers. Please try again.",
                "error"
            );
        }

        console.error(error);

    } finally {

        compareButton.disabled = false;
    }
});
