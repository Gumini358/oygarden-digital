import { toggleFavorite, getFavorites } from "./storage.js";

// Henter HTML-elementer
const searchInput = document.getElementById("search-input");
const dataMode = document.getElementById("data-mode");
const userList = document.getElementById("user-list");
const statFavorites = document.getElementById("stat-favorites");
const favoritesOnly = document.getElementById("favorites-only");

// Filtrerer brukere etter søketekst og favoritter
export function filterUsers(users) {

    const searchText = searchInput.value.toLowerCase().trim();
    const favorites = getFavorites();

    return users.filter(user => {

        // Sjekker om brukeren passer med søket
        const matchesSearch =
            user.name.toLowerCase().includes(searchText) ||
            user.email.toLowerCase().includes(searchText) ||
            user.company.name.toLowerCase().includes(searchText) ||
            user.address.city.toLowerCase().includes(searchText);

        // Sjekker om brukeren er en favoritt
        const matchesFavorite =
            !favoritesOnly.checked ||
            favorites.includes(user.id);

        return matchesSearch && matchesFavorite;
    });
}

// Aktiverer hendelseslytterne
export function setupEvents(updateUsers) {

    // Oppdaterer søket
    searchInput.addEventListener("input", updateUsers);

    // Bytter mellom norske og originale data
    dataMode.addEventListener("change", updateUsers);

    // Aktiverer filteret for favoritter
    favoritesOnly.addEventListener("change", updateUsers);

    // Håndterer klikk på favorittknapper
    userList.addEventListener("click", event => {

        const button = event.target.closest(".favorite-btn");

        if (!button) {
            return;
        }

        const userId = Number(button.dataset.id);

        // Legger til eller fjerner favoritten
        const favorites = toggleFavorite(userId);

        // Oppdaterer antall favoritter
        statFavorites.textContent = favorites.length;

        // Oppdaterer brukerkortene
        updateUsers();
    });
}