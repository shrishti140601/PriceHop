import axios from "axios";
export const myrouter = axios.create({
    baseURL: "http://localhost:4000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

myrouter.interceptors.request.use((config) => {
    config.headers['Content-Type'] = 'application/json';
    return config;
});


myrouter.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        return {
            ...error,
            data: error.response.data,
            status: error.response.status,
        };
    }
);
