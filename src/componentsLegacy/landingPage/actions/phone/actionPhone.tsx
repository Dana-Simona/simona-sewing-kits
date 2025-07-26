'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { URL_sewingKits } from '@/models/utils/urlPaths';

const STORE = 'Go to store';

const ActionPhone: React.FC = () => {
	return (
		<div className='w-full flex justify-center'>
			<Link
				className='flex w-10/12 bg-gray-500 h-52 justify-center items-center rounded-5xl ring ring-white shadow-2xl shadow-white text-4xl hover:text-[2.5rem]'
				href={URL_sewingKits}
			>
				<span className='text-white font-secondary absolute z-10 transition-all'>{STORE}</span>
				<img
					src='/placeholders/outfitPic2.jpg'
					className='brightness-50 transition-all object-cover w-full h-full rounded-5xl'
				/>
			</Link>
		</div>
	);
};

export default ActionPhone;
