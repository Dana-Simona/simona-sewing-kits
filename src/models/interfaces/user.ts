export enum UsersParser {
	ID = 'id',
	NAME = 'name',
	EMAIL = 'email',
	FAVORITES = 'favorites',
	OWNED_ITEMS = 'owned_items',
	OWNED_TOOLS = 'owned_tools',
}

export interface User {
	[UsersParser.ID]: string;
	[UsersParser.NAME]: string;
	[UsersParser.EMAIL]: string;
	[UsersParser.FAVORITES]: string[]; //array of Item ids
	[UsersParser.OWNED_ITEMS]: string[]; //array of Item ids
	[UsersParser.OWNED_TOOLS]: string[]; //array of Tool ids
}

export const mockUser: User = {
	[UsersParser.ID]: '123',
	name: 'Simona',
	email: 'aaa@gmail.com',
	favorites: ['1', '2', '3'],
	owned_items: ['1', '2', '3'],
	owned_tools: ['1223', '123124'],
};
