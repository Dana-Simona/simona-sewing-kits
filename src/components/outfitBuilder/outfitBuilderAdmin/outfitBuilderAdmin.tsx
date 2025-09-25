'use client';

import { v4 as uuid } from 'uuid';
import { Plus, X } from 'lucide-react';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { Button } from '@/commons/button/button';
import { Layer } from '@/models/interfaces/layer';
import useUpdateData from '@/models/utils/db/useUpdateData';
import useCreateData from '@/models/utils/db/useCreateData';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { useUploadImage } from '@/models/utils/imageCloud/useUploadImage';
import VariationsSlider from '../builderLayers/variationsSlider/variationsSlider';
import { SewingKitItemParser } from '@/models/interfaces/dbInterfaces/sewingKitItem';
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
	const { updateData: updateKit } = useUpdateData(
		TableNames.SEWING_KIT_ITEMS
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
		const kitId = activeLayer?.itemId;
		const newVariationId = uuid();
		const folder = 'outfits/outfitVariations';
		const newImagePath = folder + newVariationId + '.png';
		if (kitId && selectedFile) {
			uploadImage(selectedFile, folder, newVariationId);

			const newVariation: OutfitVariations = {
				[OutfitVariationsParser.ID]: newVariationId,
				[OutfitVariationsParser.ITEM_ID]: kitId,
				[OutfitVariationsParser.PNG_SRC]: newImagePath,
				[OutfitVariationsParser.X]: 0,
				[OutfitVariationsParser.Y]: 0,
				[OutfitVariationsParser.SCALE]: 1,
			};

			createOutfitVariations(newVariation);

			updateKit({
				where: { [SewingKitItemParser.ID]: kitId },
				updateFields: {
					[SewingKitItemParser.OUTFIT_VARIATIONS_IDS]: {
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
