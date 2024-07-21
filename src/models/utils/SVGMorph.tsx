'use client';
import { interpolate } from 'flubber';
import React, { useState, SVGProps, useRef, useEffect } from 'react';
import { motion, animate } from 'framer-motion';
import { SvgMorphInfo } from '../interfaces/svgMorphInfo';

interface ComponentProps {
	pathsInfo: SvgMorphInfo[];
}

type Props = ComponentProps & SVGProps<SVGPathElement>;

const SVGMorph: React.FC<Props> = ({ pathsInfo, fill }) => {
	const ref = useRef(null);
	const [pathIndex, setPathIndex] = useState<number>(0);

	const paths = pathsInfo.map((pathInfo) => pathInfo.path);

	useEffect(() => {
		if (pathIndex + 1 !== paths.length) {
			animate(0, 1, {
				duration: pathsInfo[pathIndex].duration ?? 1,
				ease: pathsInfo[pathIndex].ease ?? 'easeInOut',
				onUpdate: (latest) => {
					const interpolator = interpolate(paths[pathIndex], paths[pathIndex + 1]);
					const targetPath = interpolator(latest);
					// @ts-ignore
					ref.current.setAttribute('d', targetPath);
				},
				onComplete: () => setPathIndex(pathIndex + 1),
			});
		}
	}, [pathIndex]);

	useEffect(() => {
		setPathIndex(0);
	}, [pathsInfo]);

	return <motion.path fill={fill} d={paths[0]} ref={ref} />;
};

export default SVGMorph;
