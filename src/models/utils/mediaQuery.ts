'use client';
import { useEffect, useState } from 'react';
import { TABLET_WIDTH, LAPTOP_WIDTH, DESKTOP_WIDTH } from '../../../tailwind.config';

const useMediaQuery = () => {
    const [width, setWidth] = useState<number>(0); // default width, detect on server.

    useEffect(() => {
        window.innerWidth && setWidth(window.innerWidth);
    }, []);

    const handleResize = () => typeof window && setWidth(window.innerWidth);

    useEffect(() => {
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [handleResize]);
    return width;
};

export const ScreenMoreThanTablet = () => useMediaQuery() >= TABLET_WIDTH;
export const ScreenMoreThanLaptop = () => useMediaQuery() >= LAPTOP_WIDTH;
export const ScreenMoreThanDesktop = () => useMediaQuery() >= DESKTOP_WIDTH;
