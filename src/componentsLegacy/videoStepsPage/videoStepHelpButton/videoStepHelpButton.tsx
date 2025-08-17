'use client';
import Backdrop from '@/commons/backdrop/backdrop';
import { motion } from 'framer-motion';
import { useState } from 'react';
import ArrowIndicator from './arrow';

const instructions = 'Press any letter for next step \n Press any number for previous step \n Press space and arrow keys for video navigation';
const viewAllVideos = 'View all the videos';

const VideoStepHelpButton: React.FC = () => {
    const [isHelpNeeded, setIsHelpNeeded] = useState<boolean>(false);

    return (
        <>
            <Backdrop
                isOpen={isHelpNeeded}
                expandPoint={{ x: -500, y: -400 }}
                onClick={() => setIsHelpNeeded(false)}
                text={instructions}
            >
                <div className='absolute right-10 h-full flex flex-col justify-center items-end'>
                    <span className='text-3xl pr-20 pb-8'>{viewAllVideos}</span>
                    <ArrowIndicator className='mr-6' />
                </div>
            </Backdrop>
            <motion.div
                className='absolute top-[3svh] left-[22svw] w-24 h-24 bg-secondaryColor flex justify-center items-center 
            text-5xl rounded-4xl cursor-pointer'
                whileHover={{
                    boxShadow: '-7px 4px 11px 2px #c3e9912e',
                    scale: 1.1,
                    transition: { ease: 'easeOut', duration: 0.1 },
                }}
                onClick={() => setIsHelpNeeded((prev) => !prev)}
            >
                ?
            </motion.div>
        </>
    );
};

export default VideoStepHelpButton;
