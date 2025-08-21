interface Identifiable {
	id: string;
}

const removeItem = <T extends Identifiable>(
	fullList: T[],
	removedItem: T
): T[] => {
	return fullList.filter((item) =>
		typeof item === 'string'
			? item !== removedItem
			: item.id !== removedItem.id
	);
};

const addItem = <T extends Identifiable>(fullList: T[], addItem: T): T[] => {
	return [...fullList, addItem];
};

export const updateList = <T extends Identifiable>(
	listOfItems: T[],
	newItem: T
) => {
	const isItemAlreadyInList = listOfItems.some((item) =>
		typeof item === 'string' ? item === newItem : item.id === newItem.id
	);

	return isItemAlreadyInList
		? removeItem(listOfItems, newItem)
		: addItem(listOfItems, newItem);
};
