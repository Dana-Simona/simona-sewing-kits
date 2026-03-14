import axios from 'axios';

import { useQuery } from '@tanstack/react-query';
import {
	Bundle,
	BundleParser,
} from '@/models/interfaces/dbInterfaces/bundle';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';

const useBundle = (bundleId?: string) => {
	return useQuery<Bundle, Error>({
		queryKey: ['bundle', bundleId],
		queryFn: async () => {
			const response = await axios.post('/api/db-get', {
				table: TableNames.BUNDLES,
				where: { [BundleParser.ID]: bundleId },
			});

			if (response.data.length === 0) {
				throw new Error(`Bundle with ID ${bundleId} not found`);
			}

			return response.data[0];
		},
		enabled: !!bundleId,
		staleTime: 10 * 60 * 1000,
	});
};

export default useBundle;
