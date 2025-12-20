'use client';
import { AnimatePresence } from 'framer-motion';
import React, { useState, useEffect, PropsWithChildren } from 'react';
import ConfettiParticle from './confettiParticle';

interface ConfettiBurstProps extends PropsWithChildren {
	trigger?: boolean;
}

const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ children, trigger }) => {
	const [isExploding, setIsExploding] = useState(false);
	const colors = ['#FFC700', '#FF0000', '#2E3192', '#41BBC7', '#FF00E5'];

	useEffect(() => {
		if (trigger === undefined || trigger === true) {
			setIsExploding(true);
			const timer = setTimeout(() => setIsExploding(false), 1000);
			return () => clearTimeout(timer);
		}
	}, [trigger]);

	return (
		<div className='relative inline-flex items-center justify-center'>
			{children}

			<AnimatePresence>
				{isExploding && (
					<div className='absolute top-1/2 left-1/2 pointer-events-none'>
						{[...Array(12)].map((_, i) => (
							<ConfettiParticle
								key={i}
								color={colors[i % colors.length]}
							/>
						))}
					</div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default ConfettiBurst;
