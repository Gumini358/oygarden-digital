import axios from "axios";

// Grunnadresse til JSONPlaceholder API
const API_URL = "https://jsonplaceholder.typicode.com";

// Felles funksjon for API-forespørsler
async function getData(endpoint) {

    try {

        const response = await axios.get(`${API_URL}/${endpoint}`);

        // Logger endepunkt og HTTP-status
        console.log(`${endpoint} – HTTP-status:`, response.status);

        return {
            data: response.data,
            status: response.status
        };

    } catch (error) {

        console.error(
            `${endpoint} – HTTP-feil:`,
            error.response?.status ?? "Ingen respons"
        );

        throw error;
    }
}

// Henter brukere
export async function getUsers() {

    const result = await getData("users");

    return {
        users: result.data,
        status: result.status
    };
}

// Henter innlegg
export async function getPosts() {
    return await getData("posts");
}

// Henter oppgaver
export async function getTodos() {
    return await getData("todos");
}