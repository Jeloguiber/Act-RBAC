const users = [
    {
        username: "admin",
        password: "admin123",
        role: "admin"
    },
    {
        username: "staff",
        password: "staff123",
        role: "staff"
    },
    {
        username: "user",
        password: "user123",
        role: "user"
    }
];

function login(username, password) {
    const account = users.find(function (user) {
        return user.username === username &&
               user.password === password;
    });

    if (!account) {
        return null;
    }

    const session = {
        username: account.username,
        role: account.role
    };

    sessionStorage.setItem("session", JSON.stringify(session));

    return session;
}

function getSession() {
    const savedSession = sessionStorage.getItem("session");

    if (!savedSession) {
        return null;
    }

    try {
        const session = JSON.parse(savedSession);

        if (session && ["admin", "staff", "user"].includes(session.role)) {
            return session;
        }
    } catch (error) {
        sessionStorage.removeItem("session");
    }

    return null;
}

function requireRole(role) {
    const session = getSession();

    if (!session) {
        window.location.href = "../index.html";
        return false;
    }

    if (session.role !== role) {
        const dashboards = {
            admin: "admin-dashboard.html",
            staff: "staff-dashboard.html",
            user: "user-dashboard.html"
        };

        window.location.href = dashboards[session.role] || "../index.html";
        return false;
    }

    return true;
}

function logout() {
    sessionStorage.removeItem("session");
    window.location.href = "../index.html";
}