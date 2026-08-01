import axios from 'axios';
import { toastService } from '../services/toast.service';
import { APP_MESSAGES } from '../constants/messages';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.response.use(
  (response) => {
    const payload = response.data;
    const message = payload?.message || payload?.data?.message;

    if (message) {
      const type = payload?.success === false ? 'error' : 'success';
      toastService.show(message, type);
    }

    return response;
  },
  (error) => {
    const message = error?.response?.data?.message || error?.message || APP_MESSAGES.GENERIC_ERROR;
    toastService.show(message, 'error');
    return Promise.reject(error);
  }
);

export default api;
