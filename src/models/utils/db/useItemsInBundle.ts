import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	Item,
	ItemParser,
} from '@/models/interfaces/dbInterfaces/item';

const useItemsInBundle = (bundleId: string) => {
	const result = useQuery<Item[], Error>({
		queryKey: ['items-in-bundle', bundleId],
		queryFn: async () => {
			const response = await axios.post('/api/db-get', {
				table: TableNames.ITEMS,
				where: { [ItemParser.BUNDLE_ID]: bundleId },
			});
			return response.data;
		},
		enabled: !!bundleId,
		staleTime: 10 * 60 * 1000,
	});
	return {
		...result,
		data: result.data ?? [],
	};
};

export default useItemsInBundle;
