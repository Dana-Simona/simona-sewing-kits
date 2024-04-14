'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

import { useIsMedium, useIsSmall } from '@/models/utils/mediaQuery';

import ActionOutfits from './actionOutfits';
import ActionExploreMore from './actionExploreMore';
import OutfitBuilderButton from './outfitBuilderButton';
import ActionFreeSewingPattern from './actionFreeSewingPattern';

const EXPLORE = 'Explore more';
const FREE_PATTERNS = 'Free sewing patterns';
const OUTFIT = 'Outfit';
const BUILDER = 'builder';
const FIND_OUTFITS = 'Find outfits';

const LandingPageActions: React.FC = () => {
    return (
        <div className='relative w-fit'>
            <motion.div animate={useIsMedium() ? { x: 0 } : { x: 100 }}>
                <ActionExploreMore
                    className='scale-125 mx-16 -my-16'
                    imgSrc='/placeholders/outfitPic2.jpg'
                />
                <Link
                    href='/'
                    className='bg-primaryPink w-72 h-14 items-center flex justify-center rounded-full text-4xl font-secondary absolute left-[28rem] top-[12.5rem]'
                >
                    {EXPLORE}
                </Link>
            </motion.div>
            <motion.div animate={useIsMedium() ? { x: 0 } : { x: 100 }}>
                <ActionFreeSewingPattern
                    className='scale-125 mx-16 mt-16'
                    imgSrc='/placeholders/freeSewingPatternsLanding.png'
                />
                <Link
                    href='/'
                    className='bg-primaryPink w-[17rem] h-20 items-center text-center flex justify-center rounded-full text-4xl font-secondary absolute left-[4rem] bottom-0'
                >
                    {FREE_PATTERNS}
                </Link>
            </motion.div>
            <div>
                <ActionOutfits
                    className='scale-125 mx-16 mt-16 absolute bottom-[10rem] left-[33rem]'
                    imgSrc='/placeholders/outfitPic2.jpg'
                />
                <Link
                    href='/'
                    className='w-[17rem] h-14 items-center text-center flex justify-center rounded-full text-4xl font-secondary absolute left-[30rem] bottom-0'
                >
                    <OutfitBuilderButton className='absolute bottom-[3.5rem] right-[-0.5rem] scale-125' />
                    <span className='absolute top-[-6rem] left-[6rem]'>{OUTFIT}</span>
                    <span className='absolute bottom-[3.5rem] right-[-0.5rem]'>{BUILDER}</span>
                </Link>
                <Link
                    href='/'
                    className='bg-primaryPink w-[17rem] h-14 items-center text-center flex justify-center rounded-full text-4xl font-secondary absolute left-[50rem] bottom-[3rem]'
                >
                    {FIND_OUTFITS}
                </Link>
            </div>
        </div>
    );
};

export default LandingPageActions;
