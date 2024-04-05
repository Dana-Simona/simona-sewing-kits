export interface Tools {
    id: number; //increment
    title: string;
    basePrice: number;
    markupPrice: number;
    src?: string;
    isNegotiable: boolean;
    inStock: number;
    orderLink: string;
}