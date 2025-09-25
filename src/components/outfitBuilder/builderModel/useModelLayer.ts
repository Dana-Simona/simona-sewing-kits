'use client';
import { useCallback, useEffect, useState } from 'react';
import { AnimationScope, PanInfo, useAnimate } from 'framer-motion';
import { Layer } from '@/models/interfaces/layer';
import useGetData from '@/models/utils/db/useGetData';
import useUpdateData from '@/models/utils/db/useUpdateData';
import { useGetImageById } from '@/models/utils/imageCloud/useGetImage';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/dbInterfaces/user';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

interface UseModelLayerProps {
	layer: Layer;
	isActive: boolean;
	containerRef: React.RefObject<HTMLElement>;
}

interface UseModelLayerReturn {
	variations: OutfitVariations[];
	isLoading: boolean;
	imageUrl: string | undefined;
	isAdmin: boolean;
	scope: AnimationScope<any>;
	position: { left: number; top: number };
	relativePosition: { left: number; top: number };
	scale: number;
	handleDrag: (
		event: MouseEvent | TouchEvent | PointerEvent,
		info: PanInfo
	) => void;
	handleWheel: (event: React.WheelEvent) => void;
	handleSaveCoordinates: () => Promise<void>;
	handleResetPosition: () => Promise<void>;
}

export const useModelLayer = ({
	layer,
	isActive,
	containerRef,
}: UseModelLayerProps): UseModelLayerReturn => {
	const { data: variations, isLoading } = useGetData<OutfitVariations>(
		TableNames.OUTFIT_VARIATIONS,
		{
			where: { [OutfitVariationsParser.ID]: layer.variationId },
			enabled: !!layer,
		}
	);
	const { updateData: updateVariation } = useUpdateData(
		TableNames.OUTFIT_VARIATIONS
	);

	const { data: imageUrl } = useGetImageById(
		'outfits/outfitVariations/' + layer.variationId
	);

	const localUser = localStorage.getItem('User');
	const parsedUser: User = localUser && JSON.parse(localUser);
	const isAdmin = parsedUser?.[UsersParser.ID] === 'Admin';

	const [scope, animate] = useAnimate();
	const [position, setPosition] = useState({
		left: 0,
		top: 0,
	});
	const [relativePosition, setRelativePosition] = useState({
		left: 0,
		top: 0,
	});
	const [scale, setScale] = useState(1);

	const handleDrag = useCallback(
		(event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
			if (!containerRef.current) return;

			const relativeX = info.offset.x;
			const relativeY = info.offset.y;

			setRelativePosition({
				left: Math.round(relativeX),
				top: Math.round(relativeY),
			});
		},
		[containerRef]
	);

	const handleWheel = useCallback(
		(event: React.WheelEvent) => {
			if (!isAdmin || !isActive) return;

			event.preventDefault();
			const delta = event.deltaY;

			setScale((prevScale) => {
				if (delta < 0) {
					const up = Math.max(0.1, prevScale - 0.05);
					return Math.round(up * 100) / 100;
				} else if (delta > 0) {
					const down = Math.min(5, prevScale + 0.05);
					return Math.round(down * 100) / 100;
				}
				return prevScale;
			});
		},
		[isAdmin, isActive]
	);

	const handleSaveCoordinates = useCallback(async () => {
		const currentVariant = variations[0];
		if (!currentVariant) return;

		const finalPositionTop = position.top + relativePosition.top;
		const finalPositionLeft = position.left + relativePosition.left;

		await updateVariation({
			updateFields: {
				[OutfitVariationsParser.X]: finalPositionLeft,
				[OutfitVariationsParser.Y]: finalPositionTop,
				[OutfitVariationsParser.SCALE]: scale,
			},
			where: {
				[OutfitVariationsParser.ID]:
					currentVariant[OutfitVariationsParser.ID],
			},
		});

		await animate(scope.current, {
			x: finalPositionLeft,
			y: finalPositionTop,
		});
	}, [
		variations,
		position,
		relativePosition,
		scale,
		updateVariation,
		animate,
		scope,
	]);

	const handleResetPosition = useCallback(async () => {
		setScale(1);
		setPosition({ left: 0, top: 0 });
		setRelativePosition({ left: 0, top: 0 });
		await animate(scope.current, { x: 0, y: 0 });
	}, [animate, scope]);

	useEffect(() => {
		const initialX = variations[0]?.[OutfitVariationsParser.X] || 0;
		const initialY = variations[0]?.[OutfitVariationsParser.Y] || 0;
		const initialScale = variations[0]?.[OutfitVariationsParser.SCALE] || 1;

		setPosition({ left: initialX, top: initialY });
		setScale(initialScale);

		const animation = async () => {
			if (scope.current) {
				await animate(scope.current, { x: initialX, y: initialY });
			}
		};
		animation();
	}, [isLoading, variations, animate, scope]);

	return {
		variations: variations || [],
		isLoading,
		imageUrl,
		isAdmin,
		scope,
		position,
		relativePosition,
		scale,
		handleDrag,
		handleWheel,
		handleSaveCoordinates,
		handleResetPosition,
	};
};
