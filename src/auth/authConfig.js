export const msalConfig = {
    auth: {
        clientId: "13b354ea-86cd-4e1d-929a-6e8087b47e7c",
        authority: "https://login.microsoftonline.com/ff49c438-c469-4c10-96f6-61f54df41c9b",
        redirectUri: "http://localhost:5173",
        postLogoutRedirectUri: "http://localhost:5173",
    },
    cache: {
        cacheLocation: "sessionStorage",
        storeAuthStateInCookie: false,
    }
};
export const loginRequest = {
    scopes: [
        "openid",
        "profile",
        "email",
        ...(import.meta.env.VITE_API_SCOPE ? [import.meta.env.VITE_API_SCOPE] : []),
    ]
} 