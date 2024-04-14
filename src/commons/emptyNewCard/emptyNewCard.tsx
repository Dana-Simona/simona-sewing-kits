'use client';
import { motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';

interface Props {
    href: string;
}

const EmptyNewCard: React.FC<Props> = ({ href }) => {
    return (
        <motion.a
            href={href}
            className='rounded-3xl w-64 h-80 min-w-64 bg-white border-dashed border-4 border-black flex justify-center items-center cursor-pointer'
            whileHover={{ scale: 1.03 }}
        >
            <PlusIcon className='w-20 h-20' />
        </motion.a>
    );
};

export default EmptyNewCard;
