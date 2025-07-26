'use client';
import { motion } from 'framer-motion';

const AllVideosButton: React.FC = () => {
    return (
        <motion.div 
        className='w-10 h-36 bg-outfitSelected z-50 right-0 rounded-l-3xl flex flex-col justify-center items-center cursor-grab fixed'
        drag='x'
        dragConstraints={{ left: 0, right: 300 }}
        dragElastic={0.2}
        >
            <div className='text-white rotate-90 text-lg font-bold tracking-widest select-none'> ||| </div>
            <div className='w-[100vw] h-[100vh] fixed bg-outfitSelected right-[calc(-100vw+1px)] backdrop-blur-lg'/>
        </motion.div>
    );
};

export default AllVideosButton;
