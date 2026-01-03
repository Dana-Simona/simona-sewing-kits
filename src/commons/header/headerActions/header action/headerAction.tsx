'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

import { HeaderActionType } from '../headerActionsType';

interface Props {
    actionButton: HeaderActionType;
}

const HeaderAction: React.FC<Props> = ({ actionButton }) => {
    const pathName = usePathname();

    return (
        <Link
            className='cursor-pointer px-7 pt-0.5 pb-1.5 rounded-3xl relative flex justify-center'
            href={actionButton.linkSrc}
        >
            <span>{actionButton.title}</span>
            {pathName === actionButton.linkSrc ? (
                <motion.div
                    className='bg-secondary-color h-8 top-0 rounded-3xl absolute w-full -z-1'
                    layoutId='chosenActionBackground'
                />
            ) : null}
        </Link>
    );
};

export default HeaderAction;