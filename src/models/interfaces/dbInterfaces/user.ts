export enum UsersParser {
	ID = 'id',
	NAME = 'name',
	EMAIL = 'email',
	FAVORITES = 'favorites',
	OWNED_ITEMS = 'owned_items',
}

export interface User {
	[UsersParser.ID]: string;
	[UsersParser.NAME]: string;
	[UsersParser.EMAIL]: string;
	[UsersParser.FAVORITES]: string[]; //array of Item ids
	[UsersParser.OWNED_ITEMS]: string[]; //array of Item ids
}
