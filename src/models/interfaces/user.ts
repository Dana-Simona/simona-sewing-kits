export interface User {
    id: string;
    name: string;
    email: string;
    favorites: string[]; //array of Item ids
    ownedItems: string[]; //array of Item ids
    ownedTools: string[]; //array of Tool ids
}

export const mockUser: User = {
    id: '123',
    name: 'Simona',
    email: 'aaa@gmail.com',
    favorites: ['1', '2', '3'],
    ownedItems: ['1', '2', '3'],
    ownedTools: ['1223', '123124'],
};
