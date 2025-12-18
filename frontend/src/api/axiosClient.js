import axios from 'axios';

// Порт твого бекенду (переконайся, що він запущений саме на 5174)
const BASE_URL = 'http://localhost:5174/api/v1';

export const axiosClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Додаємо токен до кожного запиту
axiosClient.interceptors.request.use((config) => {
    // 👇 ВАЖЛИВО: Перевір, як ти назвав ключ при збереженні (в Auth.jsx).
    // Зазвичай пишуть просто "token"
    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// (Опціонально) Перехоплювач відповідей для обробки помилок
axiosClient.interceptors.response.use((response) => {
    return response;
}, (error) => {
    // Якщо токен прострочений (401), можна автоматично викидати юзера
    if (error.response && error.response.status === 401) {
        localStorage.removeItem('token');
        // window.location.href = '/auth'; // Можна розкоментувати для авто-редіректу
    }
    return Promise.reject(error);
});