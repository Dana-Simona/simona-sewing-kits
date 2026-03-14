'use client';

import { v4 as uuid } from 'uuid';
import { Plus, X } from 'lucide-react';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Layer } from '@/models/interfaces/layer';
import useUpdateData from '@/models/utils/db/useUpdateData';
import useCreateData from '@/models/utils/db/useCreateData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { useUploadImage } from '@/models/utils/imageCloud/useUploadImage';
import VariationsSlider from '../builderLayers/variationsSlider/variationsSlider';
import { ItemParser } from '@/models/interfaces/dbInterfaces/item';
import {
	OutfitVariations,
	OutfitVariationsParser,
} from '@/models/interfaces/dbInterfaces/outfitVariations';

interface Props {
	setIsAdminMode: Dispatch<SetStateAction<boolean>>;
	activeLayer: Layer | undefined;
	setActiveLayer: Dispatch<SetStateAction<Layer | undefined>>;
	setLayers: Dispatch<SetStateAction<Layer[]>>;
}

const OutfitBuilderAdmin: React.FC<Props> = ({
	setIsAdminMode,
	activeLayer,
	setLayers,
	setActiveLayer,
}) => {
	const { uploadImage } = useUploadImage();
	const { createData: createOutfitVariations } = useCreateData(
		TableNames.OUTFIT_VARIATIONS
	);
	const { updateData: updateItem } = useUpdateData(
		TableNames.ITEMS
	);

	const [selectedFile, setSelectedFile] = useState<File | null>(null);

	useEffect(() => {
		!activeLayer && setIsAdminMode(false);
	}, [activeLayer]);

	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		if (event.target.files && event.target.files.length > 0) {
			const file = event.target.files[0];
			setSelectedFile(file);
		}
	};

	const handleUploadVariant = () => {
		const itemId = activeLayer?.itemId;
		const newVariationId = uuid();
		const folder = 'outfits/outfitVariations';
		const newImagePath = folder + newVariationId + '.png';
		if (itemId && selectedFile) {
			uploadImage(selectedFile, folder, newVariationId);

			const newVariation: OutfitVariations = {
				[OutfitVariationsParser.ID]: newVariationId,
				[OutfitVariationsParser.ITEM_ID]: itemId,
				[OutfitVariationsParser.PNG_SRC]: newImagePath,
				[OutfitVariationsParser.X]: 0,
				[OutfitVariationsParser.Y]: 0,
				[OutfitVariationsParser.SCALE]: 1,
			};

			createOutfitVariations(newVariation);

			updateItem({
				where: { [ItemParser.ID]: itemId },
				updateFields: {
					[ItemParser.OUTFIT_VARIATIONS_IDS]: {
						$append: newVariationId,
					},
				},
			});
		}
	};

	return (
		<div className='flex flex-col w-full gap-5'>
			<Button
				onClick={() => setIsAdminMode(false)}
				className='w-fit'
			>
				<X />
			</Button>
			<div className='flex flex-col mx-10 gap-10 justify-center items-center'>
				<VariationsSlider
					activeLayer={activeLayer}
					setActiveLayer={setActiveLayer}
					setLayers={setLayers}
					isAdmin
				/>
				<div className='flex flex-col justify-center items-center gap-5'>
					<input
						type='file'
						onChange={handleFileChange}
					/>
					<Button
						className='aspect-square'
						onClick={handleUploadVariant}
					>
						<Plus />
					</Button>
				</div>
			</div>
		</div>
	);
};

export default OutfitBuilderAdmin;
