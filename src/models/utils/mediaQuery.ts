'use client';
import { useEffect, useState } from 'react';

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

export const PHONE_WIDTH = 700;
export const TABLET_WIDTH = 800;
export const LAPTOP_WIDTH = 1550;
export const DESKTOP_WIDTH = 1920;

export const ScreenLessThanPhone = () => useMediaQuery() <= PHONE_WIDTH;
export const ScreenMoreThanPhone = () => useMediaQuery() >= PHONE_WIDTH;
export const ScreenLessThanTablet = () => useMediaQuery() <= TABLET_WIDTH;
export const ScreenMoreThanTablet = () => useMediaQuery() >= TABLET_WIDTH;
export const ScreenLessThanLaptop = () => useMediaQuery() <= LAPTOP_WIDTH;
export const ScreenMoreThanLaptop = () => useMediaQuery() >= LAPTOP_WIDTH;
export const ScreenLessThanDesktop = () => useMediaQuery() <= DESKTOP_WIDTH;
export const ScreenMoreThanDesktop = () => useMediaQuery() >= DESKTOP_WIDTH;
