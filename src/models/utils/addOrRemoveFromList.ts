const removeItem = (fullList: string[], removeItem: string): string[] => {
	return fullList.filter((fav) => fav !== removeItem);
};

const addItem = (fullList: string[], addItem: string): string[] => {
	return [...fullList, addItem];
};

export const updateList = (listOfIds: string[], newItemId: string) => {
	const isItemAlreadyInList = listOfIds.some((item) => item === newItemId);

	return isItemAlreadyInList
		? removeItem(listOfIds, newItemId)
		: addItem(listOfIds, newItemId);
};
