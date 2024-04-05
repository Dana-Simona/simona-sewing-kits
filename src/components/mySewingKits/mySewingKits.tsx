import PlainItem from '@/commons/Items/plainItem';
import EmptyNewCard from '@/commons/emptyNewCard/emptyNewCard';
import { allMockItems } from '@/models/interfaces/item';
import { mockUser } from '@/models/interfaces/user';
import { intersectionBy } from 'lodash';

const MySewingKits: React.FC = () => {
    const currentUserOwnedItemsIds = mockUser.ownedItems.map((item) => ({ id: item }));
    const userOwnedItems = intersectionBy(allMockItems, currentUserOwnedItemsIds, 'id');

    return (
        <div className='flex'>
            {userOwnedItems.map((item) => (
                <PlainItem
                    item={item}
                    key={item.id}
                />
            ))}
            <EmptyNewCard />
        </div>
    );
};

export default MySewingKits;
