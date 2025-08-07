import { useState, useEffect } from 'react';

import useGetData from './db/getData';
import { TableNames } from '../interfaces/tableNames';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '../interfaces/sewingKitItem';

export const useAllKitsInBundle = (bundleId: string) => {
	const [allKitsInBundle, setAllKitsInBundle] = useState<SewingKitItem[]>([]);
	const { getData, isLoading } = useGetData<SewingKitItem>(
		TableNames.SEWING_KIT_ITEMS
	);

    console.log(allKitsInBundle)

	useEffect(() => {
		const fetchKitsInBundle = async () => {
			const kitsInBundle = await getData({
				where: {
					[SewingKitItemParser.BUNDLE_ID]: bundleId,
				},
			});
			setAllKitsInBundle(kitsInBundle);
		};

		fetchKitsInBundle();
	}, [bundleId]);

	return { allKitsInBundle, isLoading };
};
