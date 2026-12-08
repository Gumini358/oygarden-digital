// Nøkkel for lagring av favoritter
const STORAGE_KEY = "oygardenDigitalFavorites";

// Henter lagrede favoritter
export function getFavorites() {

    return JSON.parse(
        localStorage.getItem(STORAGE_KEY)
    ) || [];
}

// Lagrer favoritter i nettleseren
export function saveFavorites(favorites) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favorites)
    );
}

// Legger til eller fjerner en favoritt
export function toggleFavorite(userId) {

    let favorites = getFavorites();

    if (favorites.includes(userId)) {

        favorites = favorites.filter(id => id !== userId);

    } else {

        favorites.push(userId);
    }

    saveFavorites(favorites);

    return favorites;
}

// Sjekker om brukeren er en favoritt
export function isFavorite(userId) {

    return getFavorites().includes(userId);
}