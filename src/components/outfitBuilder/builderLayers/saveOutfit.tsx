'use client';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/navigation';
import { signIn, useSession } from 'next-auth/react';

import { Button } from '@/commons/button/button';
import { Layer } from '@/models/interfaces/layer';
import useCreateData from '@/models/utils/db/useCreateData';
import { URL_exploreOutfits } from '@/models/utils/urlPaths';
import { TableNames } from '@/models/interfaces/dbInterfaces/tableNames';
import { User, UsersParser } from '@/models/interfaces/dbInterfaces/user';
import { Outfit, OutfitParser } from '@/models/interfaces/dbInterfaces/outfit';
import {
	OutfitLayer,
	OutfitLayersParser,
} from '@/models/interfaces/dbInterfaces/outfitLayers';

interface Props {
	layers: Layer[];
}

const SaveOutfit: React.FC<Props> = ({ layers }) => {
	const { createData: createOutfits } = useCreateData(TableNames.OUTFITS);
	const { createData: createLayers } = useCreateData(
		TableNames.OUTFIT_LAYERS
	);
	const newOutfitId = uuidv4();
	const router = useRouter();
	const session = useSession();

	const [buttonText, setButtonText] = useState<string>('Save outfit');

	const handleSaveOutfit = async () => {
		const localStorageUser = localStorage.getItem('User');
		const user: User | undefined =
			localStorageUser && JSON.parse(localStorageUser);
		const userId = user?.[UsersParser.ID];

		const filledLayers = layers.filter((layer) => !!layer.variationId);
		if (!!filledLayers.length) {
			const newOutfitLayers: OutfitLayer[] = filledLayers.map(
				(layer) => ({
					[OutfitLayersParser.OUTFIT_ID]: newOutfitId,
					[OutfitLayersParser.VARIATION_ID]:
						layer.variationId as string,
				})
			);
			const newOutfit: Outfit = {
				[OutfitParser.ID]: newOutfitId,
				[OutfitParser.CREATOR_ID]: userId || 'Error',
				[OutfitParser.DATE_OF_CREATION]: new Date(),
			};
			if (session.status === 'authenticated') {
				await createOutfits(newOutfit);
				await newOutfitLayers.forEach((newData) => {
					createLayers(newData);
				});
				setButtonText('Saved!');
				setTimeout(() => {
					router.push(URL_exploreOutfits);
				}, 1000);
			} else {
				setButtonText('Login to save an outfit');
				signIn(); //TODO: don't lose outfit progress
			}
		} else {
			setButtonText('Design your outfit first!');
			setTimeout(() => {
				setButtonText('Save outfit');
			}, 2000);
		}
	};

	return (
		<Button
			className='absolute bottom-10 left-10 w-96'
			onClick={handleSaveOutfit}
		>
			{buttonText}
		</Button>
	);
};

export default SaveOutfit;
