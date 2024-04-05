import { Item } from '@/models/interfaces/item';

interface Props {
    item: Item;
    className?: string;
}

const PlainItem: React.FC<Props> = ({ item, className }) => {
    return (
        <img
            src={item.src}
            className={`rounded-3xl w-64 h-80 object-cover ${className}`}
        />
    );
};

export default PlainItem;
