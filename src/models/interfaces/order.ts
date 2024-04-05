import { OrderItem } from './orderItem';

export interface Order {
    id: string;
    items: OrderItem[];
    couponCode: string;
    totalPrice: number;
    date: Date;
    status: string; //enum of statuses
    trackingCode: string;
    deliveryAddress: string;
    isGift: boolean;
}