'use client';
import { AnimatePresence, Variants, motion } from 'framer-motion';
import TextSeparation from '../textSeparation/textSeparation';
import { PropsWithChildren } from 'react';

interface Props {
    isOpen: boolean;
    text: string;
    expandPoint?: {
        x: number;
        y: number;
    };
    onClick: () => void;
    className?: string;
    customComponents?: React.ReactElement;
}

const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 0;
const screenHeight = typeof window !== 'undefined' ? window.innerHeight : 0;
const maxView = screenHeight > screenWidth ? screenHeight : screenWidth;

const Backdrop: React.FC<PropsWithChildren<Props>> = ({ expandPoint, isOpen, onClick, text, children }) => {
    const variants: Variants = {
        init: { width: maxView * 2, height: maxView * 2, scale: 0, borderRadius: '50%', x: expandPoint?.x ?? 0, y: expandPoint?.y ?? 0 },
        full: { scale: 1, transition: { duration: 0.5, ease: 'easeIn' } },
        exit: { scale: 0, transition: { duration: 0.5, ease: 'easeOut' } },
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className='bg-blurPink fixed backdrop-blur-xl z-40 overflow-hidden'
                        variants={variants}
                        initial='init'
                        animate='full'
                        exit='exit'
                    />
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, transition: { delay: 0.4 } }}
                        exit={{ opacity: 0 }}
                        onClick={onClick}
                        className=' w-full h-full z-50 cursor-pointer justify-center items-center flex'
                    >
                        <span className='text-5xl font-thin  leading-[4rem]'>
                            <TextSeparation text={text} />
                        </span>
                        <div className='absolute w-full h-full'>{children}</div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Backdrop;
