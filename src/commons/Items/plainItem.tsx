'use client';
import { SewingKitItem } from '@/models/interfaces/sewingKitItem';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface Props {
    item: SewingKitItem;
    href: string;
    className?: string;
}

const PlainItem: React.FC<Props> = ({ item, className, href }) => {
    return (
        <motion.div
            className={`rounded-3xl w-64 h-80 cursor-pointer overflow-hidden relative ${className}`}
            whileHover={{ boxShadow: '-1px 1px 20px 7px #97828261' }}
        >
            <Link href={href}>
                <img
                    src={item.src}
                    className='w-full h-full object-cover z-10 absolute top-0'
                />
            </Link>
            <motion.div
                whileHover={{ opacity: 0.6 }}
                initial={{ opacity: 0 }}
                className='w-full h-full bg-black z-20 absolute top-0'
            ></motion.div>
        </motion.div>
    );
};

export default PlainItem;
