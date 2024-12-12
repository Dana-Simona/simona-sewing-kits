'use client';
import { useEffect } from 'react';

interface ParallaxOptions {
	strength?: number; // Controls the intensity of the effect
	hoverOnly?: boolean; // Enables the effect only on hover
}

const useParallaxEffect = (selector: string, options: ParallaxOptions = {}) => {
	const { strength = 30, hoverOnly = false } = options;

	useEffect(() => {
		const startingPoints = new Map<Element, { startX: number; startY: number }>();

		const handleMouseMove = (event: MouseEvent) => {
			const elements = document.querySelectorAll(selector);

			elements.forEach((element) => {
				const el = element as HTMLElement;
				const rect = el.getBoundingClientRect();

				// Get the starting point for this element
				const { startX, startY } = startingPoints.get(el) || {
					startX: rect.left + rect.width / 2,
					startY: rect.top + rect.height / 2,
				};

				// Calculate movement relative to the starting point
				const deltaX = (event.clientX - startX) / rect.width;
				const deltaY = (event.clientY - startY) / rect.height;

				const offsetX = deltaX * strength;
				const offsetY = deltaY * strength;

				el.style.transition = 'transform 0s'; // Disable transition during movement
				el.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
			});
		};

		const handleMouseEnter = (event: MouseEvent) => {
			const target = event.currentTarget as HTMLElement;
			const rect = target.getBoundingClientRect();

			// Store the initial mouse position as the center point
			const startX = event.clientX;
			const startY = event.clientY;

			startingPoints.set(target, { startX, startY });
			target.style.transition = 'transform 0s'; // Reset transition
		};

		const handleMouseLeave = (event: MouseEvent) => {
			const target = event.currentTarget as HTMLElement;
			target.style.transition = 'transform 0.3s ease'; // Smoothly reset position
			target.style.transform = ''; // Reset transform
			startingPoints.delete(target); // Clean up the stored point
		};

		if (hoverOnly) {
			// Attach listeners to elements directly
			const elements = document.querySelectorAll(selector);

			elements.forEach((element) => {
				const el = element as HTMLElement;
				el.addEventListener('mouseenter', handleMouseEnter as EventListener);
				el.addEventListener('mousemove', handleMouseMove as EventListener);
				el.addEventListener('mouseleave', handleMouseLeave as EventListener);
			});

			return () => {
				elements.forEach((element) => {
					const el = element as HTMLElement;
					el.removeEventListener('mouseenter', handleMouseEnter as EventListener);
					el.removeEventListener('mousemove', handleMouseMove as EventListener);
					el.removeEventListener('mouseleave', handleMouseLeave as EventListener);
				});
			};
		} else {
			// Global mousemove effect
			document.addEventListener('mousemove', handleMouseMove as EventListener);

			return () => {
				document.removeEventListener('mousemove', handleMouseMove as EventListener);
			};
		}
	}, [selector, strength, hoverOnly]);
};

export default useParallaxEffect;
