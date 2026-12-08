// Fiktive norske brukerdata for Øygarden Digital
const norwegianUsers = [
    { name: "Erik Hansen", city: "Straume", department: "Digitalisering og IKT" },
    { name: "Ingrid Olsen", city: "Rong", department: "Administrasjon" },
    { name: "Thomas Nilsen", city: "Steinsland", department: "Teknisk avdeling" },
    { name: "Anne Johansen", city: "Hellesøy", department: "Kundeservice" },
    { name: "Lars Berg", city: "Telavåg", department: "Økonomi" },
    { name: "Kristin Larsen", city: "Klokkarvik", department: "Personalavdeling" },
    { name: "Morten Pedersen", city: "Misje", department: "Beredskap" },
    { name: "Sofie Andersen", city: "Ågotnes", department: "Kommunikasjon" },
    { name: "Anders Solberg", city: "Skogsvåg", department: "Eiendom" },
    { name: "Marianne Dahl", city: "Fjell", department: "Plan og utvikling" }
];

// Tilpasser API-data til norsk demovisning
export function localizeUsers(users) {

    return users.map((user, index) => {

        const localUser = norwegianUsers[index];

        if (!localUser) {
            return user;
        }

        return {
            ...user,
            name: localUser.name,
            email: `bruker${user.id}@example.com`,
            phone: "Ikke tilgjengelig",

            address: {
                ...user.address,
                city: localUser.city
            },

            company: {
                ...user.company,
                name: localUser.department
            }
        };
    });
}

// Kobler brukere sammen med innlegg og oppgaver
export function enrichUsers(users, posts, todos) {

    return users.map(user => {

        // Finner brukerens innlegg
        const userPosts = posts.filter(
            post => post.userId === user.id
        );

        // Finner brukerens oppgaver
        const userTodos = todos.filter(
            todo => todo.userId === user.id
        );

        // Finner fullførte oppgaver
        const completedTodos = userTodos.filter(
            todo => todo.completed
        );

        return {
            ...user,
            postsCount: userPosts.length,
            todosCount: userTodos.length,
            completedCount: completedTodos.length
        };
    });
}