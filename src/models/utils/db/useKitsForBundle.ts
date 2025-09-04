import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/dbInterfaces/sewingKitItem';

const useKitsForBundle = (bundleId: string) => {
	const result = useQuery<SewingKitItem[], Error>({
		queryKey: ['kits-for-bundle', bundleId],
		queryFn: async () => {
			const response = await axios.post('/api/db-get', {
				table: TableNames.SEWING_KIT_ITEMS,
				where: { [SewingKitItemParser.BUNDLE_ID]: bundleId },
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

export default useKitsForBundle;
