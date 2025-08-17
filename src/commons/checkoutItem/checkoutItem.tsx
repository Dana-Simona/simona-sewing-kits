'use client';
import { cn } from '@/lib/utils';
import Card from '@/components/browse/items/card';
import { ParseColorGradientsToClass } from '@/models/enums/colors';
import {
	SewingKitItem,
	SewingKitItemParser,
} from '@/models/interfaces/sewingKitItem';
import {
	ShopItemsBundle,
	ShopItemsBundleParser,
} from '@/models/interfaces/shopItemBundle';
import useGetData from '@/models/utils/db/getData';
import { Tools, ToolsParser } from '@/models/interfaces/tools';
import { TableNames } from '@/models/interfaces/tableNames';
import { useEffect, useState } from 'react';

const addedToCart = 'Added to your cart';

interface Props {
	calculatedPrice: number;
	bundle: ShopItemsBundle;
	selectedKit: SewingKitItem;
	selectedSize: string;
	selectedToolsIds: string[];
}

const CheckoutItem: React.FC<Props> = ({
	calculatedPrice,
	bundle,
	selectedKit,
	selectedSize,
	selectedToolsIds,
}) => {
	const { getData: getTools } = useGetData<Tools>(TableNames.TOOLS);
	const [tools, setTools] = useState<Tools[]>([]);

	useEffect(() => {
		const findChosenTools = async () => {
			const chosenTools = await getTools({
				where: { [ToolsParser.ID]: selectedToolsIds },
			});
			setTools(chosenTools);
		};

		findChosenTools();
	}, []);

	return (
		<div
			className='flex gap-1 w-full relative justify-center items-center 
				rounded-4xl overflow-hidden'
		>
			<span
				className='absolute text-primaryColor top-0 text-3xl 
					font-main bg-secondaryColor/50 shadow-xl p-3 rounded-r-full left-0 backdrop-blur'
			>
				{addedToCart}
			</span>
			<Card
				bundle={bundle}
				displayedKit={selectedKit[SewingKitItemParser.SRC]}
				className='w-full'
			/>
			<div
				className='absolute w-full h-3/6 bottom-0
					text-white flex flex-col justify-center items-center'
			>
				<div
					className='bg-black/50 backdrop-blur flex flex-col 
						font-main gap-2 p-10 relative w-full h-full rounded-t-xl'
				>
					<span>{bundle[ShopItemsBundleParser.TITLE]}</span>
					<span>{selectedKit[SewingKitItemParser.COLOR]}</span>
					<span>{selectedSize.toUpperCase()}</span>
				</div>
				<div
					className={cn(
						'w-full bottom-0 rounded-t-sm absolute h-3/6 flex gap-5 p-8',
						ParseColorGradientsToClass[
							selectedKit[SewingKitItemParser.COLOR]
						],
						'brightness-50 saturate-150'
					)}
				/>
				<div className='w-full bottom-0 rounded-t-sm absolute h-3/6 flex gap-5 p-8'>
					{tools.map((tool) => (
						<img
							src={tool[ToolsParser.SRC]}
							className='rounded-3xl opacity-90 shadow-xl'
						/>
					))}
				</div>
				<div
					className=' bg-secondaryColor/80 backdrop-blur-xl absolute rounded-full aspect-square w-16
						text-black flex justify-center items-center ring-black/50 ring-8'
				>
					{calculatedPrice}$
				</div>
			</div>
		</div>
	);
};

export default CheckoutItem;
