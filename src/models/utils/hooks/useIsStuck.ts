import { useRef, useState, useEffect } from 'react';

interface Props {
	rootMargin: string;
}

const useIsStuck = <T extends HTMLElement>({ rootMargin }: Props) => {
	const ref = useRef<T>(null);

	const [isSticky, setIsSticky] = useState(false);

	useEffect(() => {
		if (!ref.current) {
			return;
		}

		const observer = new IntersectionObserver(
			([event]) => setIsSticky(event.intersectionRatio < 1),
			{ threshold: [1], rootMargin: rootMargin }
		);
		observer.observe(ref.current);

		return () => observer.disconnect();
	}, []);

	return { ref, isSticky };
};

export default useIsStuck;
