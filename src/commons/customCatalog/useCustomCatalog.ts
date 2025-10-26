'use client';
import { isArray } from 'lodash';
import { useEffect, useMemo, useState } from 'react';

import useInfiniteData from '@/models/utils/db/useInfiniteData';

import { BrowseItemsProps } from './customCatalog';

export const useCustomCatalog = <T extends Record<string, string>>({
	fetchFromTable,
	whereClause,
}: BrowseItemsProps<T>) => {
	const itemsPerPage = 5;

	const [totalProductsAmount, setTotalProductsAmount] = useState<number>(0);

	const fullWhereClause = useMemo(() => {
		const where: Record<string, any> = {};

		whereClause &&
			Object.entries(whereClause)?.forEach((clause) => {
				if (typeof clause[1] === 'object' && !isArray(clause[1]) && clause[1]) {
					Object.entries(clause[1]).forEach((subClause) => {
						const isEmpty = isArray(subClause[1])
							? !subClause[1][0]
							: !subClause[1]; //notice: value 'false' will not filter anything out
						//ex: isModest = 'false' will show both true and false

						if (!isEmpty) {
							if (subClause[0].startsWith('$')) {
								where[clause[0]] = clause[1];
							} else {
								where[`${clause[0]} ->> '${subClause[0]}'`] =
									subClause[1];
							}
						}
					});
				} else {
					where[clause[0]] = clause[1];
				}
			});

		return where;
	}, [whereClause]);

	const {
		data,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		isError,
		error,
	} = useInfiniteData(fetchFromTable, {
		pageSize: itemsPerPage,
		where: fullWhereClause,
	});

	const allItems = useMemo(() => {
		return data?.pages.flatMap((page) => page.data) || [];
	}, [data]);

	useEffect(() => {
		const countProducts = data?.pages[0]?.pagination.totalCount || 0;
		setTotalProductsAmount(countProducts);
	}, [data?.pages]);

	const loadMoreData = async () => {
		if (hasNextPage && !isFetchingNextPage) {
			await fetchNextPage();
		}
	};

	return {
		isLoading,
		isError,
		error,
		allItems,
		totalProductsAmount,
		loadMoreData,
		hasNextPage,
		isFetchingNextPage,
		setTotalProductsAmount,
	};
};
