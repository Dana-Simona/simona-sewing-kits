'use client'
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';

import { HeaderActionType } from '../headerActionsType';

interface Props {
    actionButton: HeaderActionType;
}

const HeaderAction: React.FC<Props> = ({ actionButton }) => {
    const pathName = usePathname();

    return (
        <AnimatePresence >
            <Link
                className='cursor-pointer px-7 pt-0.5 pb-1.5 rounded-3xl w-full'
                href={actionButton.linkSrc}
            >
                <span className='z-20'>
                    {actionButton.title}
                </span>
                {
                    (pathName === actionButton.linkSrc) ?
                        <motion.div
                            className='bg-primaryPink h-8 -z-1 m-[-26px] rounded-3xl'
                            layoutId='underline'
                        />
                        : null
                }
            </Link>
        </AnimatePresence>
    )
}

export default HeaderAction;