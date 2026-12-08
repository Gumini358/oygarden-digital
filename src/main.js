import "./style.css";
import { getUsers, getPosts, getTodos } from "./api.js";
import { displayUsers, displayStatus } from "./dom.js";
import { localizeUsers, enrichUsers } from "./data.js";
import { filterUsers, setupEvents } from "./events.js";
import { getFavorites } from "./storage.js";

// Henter HTML-elementer
const dataMode = document.getElementById("data-mode");
const demoInfo = document.getElementById("demo-info");

// Henter statistikkelementer
const statUsers = document.getElementById("stat-users");
const statPosts = document.getElementById("stat-posts");
const statTodos = document.getElementById("stat-todos");
const statFavorites = document.getElementById("stat-favorites");

// Lagrer originale API-data
let originalUsers = [];
let posts = [];
let todos = [];

// Oppdaterer administrativ statistikk
function updateStatistics() {
    statUsers.textContent = originalUsers.length;
    statPosts.textContent = posts.length;
    statTodos.textContent = todos.length;
    statFavorites.textContent = getFavorites().length;
}

// Oppdaterer brukervisningen
function updateUsers() {

    const isNorwegian = dataMode.value === "norwegian";

    // Velger norsk demo eller originale API-data
    const users = isNorwegian
        ? localizeUsers(originalUsers)
        : originalUsers;

    // Oppdaterer informasjon om datakilden
    demoInfo.textContent = isNorwegian
        ? "Demoprosjekt med fiktive norske brukerdata."
        : "Originale data fra JSONPlaceholder API.";

    // Kobler brukere sammen med innlegg og oppgaver
    const enrichedUsers = enrichUsers(users, posts, todos);

    // Filtrerer brukerne
    const filteredUsers = filterUsers(enrichedUsers);

    // Viser brukerne på nettsiden
    displayUsers(filteredUsers);
}

// Starter applikasjonen
async function init() {

    try {

        displayStatus("Henter data fra API...");

        // Henter data fra tre endepunkter samtidig
        const [usersResult, postsResult, todosResult] =
            await Promise.all([
                getUsers(),
                getPosts(),
                getTodos()
            ]);

        // Lagrer data fra API
        originalUsers = usersResult.users;
        posts = postsResult.data;
        todos = todosResult.data;

        // Oppdaterer statistikk og brukervisning
        updateStatistics();
        updateUsers();

        // Viser faktisk HTTP-status
        displayStatus(
            `API tilkoblet – HTTP ${usersResult.status}`
        );

    } catch (error) {

        console.error("Kunne ikke hente API-data:", error);

        const status = error.response?.status ?? "Ingen respons";

        displayStatus(`API-feil – ${status}`);
    }
}

// Aktiverer hendelseslytterne
setupEvents(updateUsers);

// Kjører applikasjonen
init();