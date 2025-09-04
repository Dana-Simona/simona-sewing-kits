import Link from 'next/link';
import PlainItem from '@/commons/Items/plainItem';
import EmptyNewCard from '@/commons/emptyNewCard/emptyNewCard';
import { allMockItems } from '@/models/interfaces/dbInterfaces/sewingKitItem';
import { mockUser } from '@/models/interfaces/dbInterfaces/user';
import { intersectionBy } from 'lodash';

const MySewingKits: React.FC = () => {
    const currentUserOwnedItemsIds = mockUser.ownedItems.map((item) => ({ id: item }));
    const userOwnedItems = intersectionBy(allMockItems, currentUserOwnedItemsIds, 'id');

    return (
        <div className='flex gap-10 flex-wrap p-11'>
            {userOwnedItems.map((item) => (
                <PlainItem
                    key={item.id}
                    item={item}
                    // href='/'
                />
            ))}
            <EmptyNewCard href='' />
        </div>
    );
};

export default MySewingKits;
