import axios, { CreateAxiosDefaults } from "axios";

const API_URL: string = 'https://api.openweathermap.org';

export function createApiInstance({ baseURL, ...rest }: CreateAxiosDefaults) {
	const apiInstance = axios.create({
		baseURL: `${API_URL}/${baseURL}`,
		...rest
	});

	return apiInstance;
};
