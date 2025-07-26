'use client';
import { interpolate } from 'flubber';
import React, { useState, useRef, useEffect } from 'react';
import { motion, animate, SVGMotionProps } from 'framer-motion';

import { SvgMorphType } from '../interfaces/svgMorphInfo';

interface Props extends SVGMotionProps<SVGPathElement> {
	pathsInfo: SvgMorphType;
	isChangedByHover?: boolean;
}

const SVGMorph: React.FC<Props> = ({ pathsInfo, isChangedByHover, ...props }) => {
	const ref = useRef<any>(null);
	const controlsRef = useRef<any>(null);
	const latestValueRef = useRef<number>(1);

	const [pathIndex, setPathIndex] = useState<number>(0);

	const paths = typeof pathsInfo !== 'string' ? pathsInfo.map((pathInfo) => pathInfo.path) : [];

	useEffect(() => {
		if (typeof pathsInfo !== 'string' && pathIndex + 1 < paths.length) {
			const startFrom = isChangedByHover ? 1 - latestValueRef.current : 0;

			controlsRef.current = animate(startFrom, 1, {
				duration: pathsInfo[pathIndex]?.duration ?? 1,
				ease: pathsInfo[pathIndex]?.ease ?? 'easeInOut',
				onUpdate: (latest) => {
					const interpolator = interpolate(paths[pathIndex], paths[pathIndex + 1]);
					const targetPath = interpolator(latest);
					ref.current.setAttribute('d', targetPath);
					if (isChangedByHover) {
						latestValueRef.current = latest;
					}
				},
				onComplete: () => setPathIndex(pathIndex + 1),
			});
		}
		return () => {
			if (controlsRef.current) {
				controlsRef.current.stop();
			}
		};
	}, [pathIndex, pathsInfo]);

	useEffect(() => {
		setPathIndex(0);
	}, [pathsInfo]);

	return <motion.path {...props} d={typeof pathsInfo === 'string' ? pathsInfo : paths[0]} ref={ref} />;
};

export default SVGMorph;
