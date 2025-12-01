import axios from 'axios';

const api = axios.create({
    // baseURL: 'http://localhost:8080' // Antigo (Local)
    baseURL: 'https://backend-tarefas-3ol0.onrender.com' // Novo (Nuvem - Render)
});

export default api;