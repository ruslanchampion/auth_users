import axios from "axios";

const projectId = process.env.MOCKAPI_PROJECT_ID;

if (!projectId) {
  // Не кидаем исключение, чтобы приложение могло стартовать,
  // но даём понятный сигнал в консоль.
  // eslint-disable-next-line no-console
  console.warn(
    "MOCKAPI_PROJECT_ID не задан. Укажите его в .env, иначе запросы к API работать не будут."
  );
}

const MOCKAPI_BASE_URL = projectId
  ? `https://${projectId}.mockapi.io/api/v1`
  : "";

export const http = axios.create({
  baseURL: MOCKAPI_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});
