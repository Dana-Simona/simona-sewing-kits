import { useState, useEffect } from 'react';
import useGetData from '../db/getData';
import { SewingKitItem, SewingKitItemParser } from '@/models/interfaces/sewingKitItem';
import { TableNames } from '@/models/interfaces/tableNames';


export const useAllKitsInBundle = (bundleId: string) => {
	const [allKitsInBundle, setAllKitsInBundle] = useState<SewingKitItem[]>([]);
	const { getData, isLoading } = useGetData<SewingKitItem>(
		TableNames.SEWING_KIT_ITEMS
	);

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
