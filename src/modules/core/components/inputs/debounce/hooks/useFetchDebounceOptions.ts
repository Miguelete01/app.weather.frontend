import { AxiosResponse } from 'axios';
import { useState } from 'react';
import { toast } from 'react-toastify';

type Props<TOption> = {
	getOptionsService: (
		querySearch: string,
	) => Promise<AxiosResponse<TOption[]>>;
};

export const useFetchDebounceOptions = <T>({
	getOptionsService,
}: Props<T>) => {
	const [search, setSearch] = useState<string>('');
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [options, setOptions] = useState<T[]>([]);

	const clearOptions = () => {
		setOptions([]);
		setSearch('');
	};

	const getOptions = async (querySearch = '') => {
		try {
			setIsLoading(true);
			const optionsResponse = await getOptionsService(querySearch);
			const { data } = optionsResponse;

			setOptions(data);
		} catch (error) {
			toast.error('Ha ocurrido un error al obtener las opciones');
			setOptions([]);
			console.log(error);
		} finally {
			setIsLoading(false);
		}
	};

	return {
		options,
		isLoading,
		getOptions,
		clearOptions,
		search,
		setSearch
	};
};
