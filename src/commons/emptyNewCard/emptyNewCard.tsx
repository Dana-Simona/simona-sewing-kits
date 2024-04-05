import { PlusIcon } from 'lucide-react';

const EmptyNewCard: React.FC = () => {
    return (
        <div className='rounded-3xl w-64 h-80 bg-white border-dashed border-4 border-black flex justify-center items-center'>
            <PlusIcon className='w-20 h-20' />
        </div>
    );
};

export default EmptyNewCard;
