'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

// import { LAPTOP_WIDTH } from '@/models/utils/mediaQuery';

import ActionOutfits from '../actions/pc/svgs/actionOutfits';
import ActionExploreMore from '../actions/pc/svgs/actionExploreMore';
import OutfitBuilderButton from './outfitBuilderButton';
import ActionFreeSewingPattern from '../actions/pc/svgs/actionFreeSewingPattern';

const EXPLORE = 'Explore more';
const FREE_PATTERNS = 'Free sewing patterns';
const OUTFIT = 'Outfit';
const BUILDER = 'builder';
const FIND_OUTFITS = 'Find outfits';

const LandingPageActions: React.FC = () => {
    const MoreThanLaptop = typeof window && window.innerWidth >= 99999; //generic number to fix and redact all eventually

    return (
        <div className='relative w-fit'
            style={{ height: MoreThanLaptop ? '70vh' : 'auto' }}>
            <>
                <motion.div
                    className='relative z-20'
                    animate={MoreThanLaptop ? { x: 0 } : { x: 100 }}
                >
                    <ActionExploreMore
                        className='scale-125 mx-16 -my-16'
                        imgSrc='/placeholders/outfitPic2.jpg'
                    />
                    <Link
                        href='/sewingKits'
                        className='bg-primaryPink w-72 h-14 items-center flex justify-center 
                        rounded-full text-4xl font-secondary absolute left-[28rem] top-[12.5rem]'
                    >
                        {EXPLORE}
                    </Link>
                </motion.div>
                <motion.div
                    className='relative'
                    animate={MoreThanLaptop ? { x: 0 } : { x: 100 }}
                >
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
                <motion.div
                    className='relative'
                    animate={MoreThanLaptop ? { x: 500, y: -550 } : { x: 100, y: -90 }}
                >
                    <ActionOutfits
                        className='scale-125 mx-16 mt-16'
                        imgSrc='/placeholders/outfitPic3.jpg'
                    />
                    <Link
                        href='/outfitBuilder'
                        className='w-[17rem] h-14 items-center text-center flex justify-center rounded-full text-4xl font-secondary'
                    >
                        <OutfitBuilderButton className='absolute bottom-[-3rem] left-[2.5rem] scale-125' />
                        <span className='absolute bottom-2 left-14'>{OUTFIT}</span>
                        <span className='absolute -bottom-12 left-32'>{BUILDER}</span>
                    </Link>
                    <Link
                        href='/'
                        className='bg-primaryPink w-[17rem] h-14 items-center text-center flex justify-center 
                        rounded-full text-4xl font-secondary absolute right-[5rem] bottom-[-3.7rem]'
                    >
                        {FIND_OUTFITS}
                    </Link>
                </motion.div>
            </>
        </div>
    );
};

export default LandingPageActions;
