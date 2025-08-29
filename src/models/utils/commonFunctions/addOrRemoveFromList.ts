interface Props {
	id?: string;
}

const removeItem = <T extends string | Props>(
	fullList: T[],
	removedItem: T
): T[] => {
	return fullList.filter((item) =>
		typeof item === 'string'
			? item !== removedItem
			: (item as Props).id !== (removedItem as Props).id
	);
};

const addItem = <T extends string | Props>(fullList: T[], addItem: T): T[] => {
	return [...fullList, addItem];
};

export const updateList = <T extends string | Props>(
	listOfItems: T[],
	newItem: T
) => {
	const isItemAlreadyInList = listOfItems.some((item) =>
		typeof item === 'string'
			? item === newItem
			: (item as Props).id === (newItem as Props).id
	);

	return isItemAlreadyInList
		? removeItem(listOfItems, newItem)
		: addItem(listOfItems, newItem);
};
