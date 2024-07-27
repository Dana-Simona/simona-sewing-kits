'use client';
import { interpolate } from 'flubber';
import React, { useState, useRef, useEffect } from 'react';
import { motion, animate, SVGMotionProps } from 'framer-motion';
import { SvgMorphType } from '../interfaces/svgMorphInfo';

interface Props extends SVGMotionProps<SVGPathElement> {
	pathsInfo: SvgMorphType;
}

const SVGMorph: React.FC<Props> = ({ pathsInfo, ...props }) => {
	const ref = useRef(null);
	const [pathIndex, setPathIndex] = useState<number>(0);

	const paths = typeof pathsInfo !== 'string' ? pathsInfo.map((pathInfo) => pathInfo.path) : [];

	useEffect(() => {
		if (typeof pathsInfo !== 'string' && pathIndex + 1 < paths.length) {
			animate(0, 1, {
				duration: pathsInfo[pathIndex]?.duration ?? 1,
				ease: pathsInfo[pathIndex]?.ease ?? 'easeInOut',
				onUpdate: (latest) => {
					const interpolator = interpolate(paths[pathIndex], paths[pathIndex + 1]);
					const targetPath = interpolator(latest);
					// @ts-ignore
					ref.current.setAttribute('d', targetPath);
				},
				onComplete: () => setPathIndex(pathIndex + 1),
			});
		}
	}, [pathIndex, pathsInfo]);

	useEffect(() => {
		setPathIndex(0);
	}, [pathsInfo]);

	return <motion.path {...props} d={typeof pathsInfo === 'string' ? pathsInfo : paths[0]} ref={ref} />;
};

export default SVGMorph;
