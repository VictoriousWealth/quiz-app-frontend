import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || (process.env.NODE_ENV === 'production'
    ? 'https://quiz-app-backend.nick-efe-oni.dev'
    : 'http://localhost:8000'),
});

export default API;
