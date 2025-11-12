import axios from 'axios';

const baseURL = 'https://jsonplaceholder.typicode.com/';

const axiosInstance = axios.create({
    baseURL,
    withCredentials: true,
    headers: { Accept: 'application/json' },
});

axiosInstance.interceptors.request.use((config) => {
    config.withCredentials = config.withCredentials ?? true;

    const hasData = Boolean(config.data);
    const isForm = config.data instanceof FormData;

    if (hasData && !isForm) {
        config.headers = config.headers || {};
        if (!('Content-Type' in (config.headers as Record<string, unknown>))) {
            (config.headers as Record<string, string>)['Content-Type'] = 'application/json';
        }
    }

    return config;
});

axiosInstance.interceptors.response.use(
    (res) => res,
    (err) => {
        const status = err.response?.status;
        if (status === 401 || status === 403) {
            return Promise.reject(new Error('Unauthorized'));
        }
        return Promise.reject(err);
    }
);

export default axiosInstance;
