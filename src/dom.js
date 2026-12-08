import { isFavorite } from "./storage.js";

// Henter HTML-elementer
const userList = document.getElementById("user-list");
const userCount = document.getElementById("user-count");
const apiStatus = document.getElementById("api-status");

// Viser brukerne på nettsiden
export function displayUsers(users) {

    userCount.textContent = `Antall brukere: ${users.length}`;

    // Viser melding dersom ingen brukere blir funnet
    if (users.length === 0) {
        userList.textContent = "Ingen brukere funnet.";
        return;
    }

    // Lager brukerkort med map()
    const cards = users.map(user => {

        const favorite = isFavorite(user.id);

        const card = document.createElement("article");
        card.classList.add("user-card");

        // Lager overskriften på brukerkortet
        const heading = document.createElement("div");
        heading.classList.add("user-card-header");

        const name = document.createElement("h3");
        name.textContent = user.name;

        // Lager favorittknappen
        const button = document.createElement("button");

        button.type = "button";
        button.classList.add("favorite-btn");
        button.classList.toggle("active", favorite);
        button.dataset.id = user.id;

        button.textContent = favorite ? "★" : "☆";

        button.setAttribute("aria-pressed", String(favorite));
        button.setAttribute("aria-label", `Favoritt: ${user.name}`);

        heading.append(name, button);
        card.appendChild(heading);

        // Viser brukeropplysninger
        const details = [
            `E-post: ${user.email}`,
            `Telefon: ${user.phone}`,
            `Firma: ${user.company.name}`,
            `Sted: ${user.address.city}`
        ];

        details.forEach(detail => {

            const paragraph = document.createElement("p");
            paragraph.textContent = detail;

            card.appendChild(paragraph);
        });

        // Lager statistikk for brukeren
        const statistics = document.createElement("div");
        statistics.classList.add("user-statistics");

        const statisticsData = [
            {
                label: "📄 Innlegg",
                value: user.postsCount
            },
            {
                label: "📋 Oppgaver",
                value: user.todosCount
            }
        ];

        statisticsData.forEach(item => {

            const statBox = document.createElement("div");
            statBox.classList.add("user-stat-box");

            const label = document.createElement("span");
            label.textContent = item.label;

            const value = document.createElement("strong");
            value.textContent = item.value;

            statBox.append(label, value);
            statistics.appendChild(statBox);
        });

        card.appendChild(statistics);

        // Beregner prosentandel fullførte oppgaver
        const percentage = user.todosCount > 0
            ? Math.round(
                user.completedCount / user.todosCount * 100
            )
            : 0;

        // Lager fremdriftsoversikt
        const progressSection = document.createElement("div");
        progressSection.classList.add("progress-section");

        const progressHeader = document.createElement("div");
        progressHeader.classList.add("progress-header");

        const progressLabel = document.createElement("span");
        progressLabel.textContent = "Fullførte oppgaver";

        const progressValue = document.createElement("strong");

        progressValue.textContent =
            `${user.completedCount}/${user.todosCount} (${percentage}%)`;

        progressHeader.append(progressLabel, progressValue);

        // Lager fremdriftsindikatoren
        const progressBar = document.createElement("progress");

        progressBar.classList.add("progress-bar");
        progressBar.max = 100;
        progressBar.value = percentage;

        progressBar.setAttribute(
            "aria-label",
            `Fullførte oppgaver for ${user.name}`
        );

        progressSection.append(progressHeader, progressBar);

        card.appendChild(progressSection);

        return card;
    });

    userList.replaceChildren(...cards);
}

// Oppdaterer API-status og statusfarge
export function displayStatus(message) {

    apiStatus.textContent = message;

    apiStatus.classList.remove("online", "offline", "loading");

    if (message.startsWith("API tilkoblet")) {

        apiStatus.classList.add("online");

    } else if (message.startsWith("API-feil")) {

        apiStatus.classList.add("offline");

    } else {

        apiStatus.classList.add("loading");
    }
}
