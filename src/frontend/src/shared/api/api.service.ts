import api from './axios';

const unwrap = <T>(res: any): T => {
	// backend responses are wrapped as { success, message, data }
	const payload = res.data ?? res;
	return (payload && (payload.data ?? payload)) as T;
};

export const get = <T>(url: string) => api.get(url).then((res) => unwrap<T>(res));
export const getQuery = <T>(url: string, params: Record<string, unknown>) =>
	api.get(url, { params }).then((res) => unwrap<T>(res));
export const post = <T>(url: string, body: unknown) => api.post(url, body).then((res) => unwrap<T>(res));
export const patch = <T>(url: string, body: unknown) => api.patch(url, body).then((res) => unwrap<T>(res));
export const put = <T>(url: string, body: unknown) => api.put(url, body).then((res) => unwrap<T>(res));
export const remove = <T>(url: string) => api.delete(url).then((res) => unwrap<T>(res));
