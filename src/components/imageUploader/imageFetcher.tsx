import React, { useState } from 'react';
import { useGetImage } from '@/models/utils/imageCloud/useGetImage';

const ImageFetcher = () => {
	const {
		data: imageUrl,
		isLoading,
		isError,
	} = useGetImage('folder', 'imageName');

	return (
		<div className='flex flex-col items-center justify-center p-8 bg-gray-50 rounded-lg shadow-md max-w-md mx-auto space-y-4'>
			<img src={imageUrl} />
		</div>
	);
};

export default ImageFetcher;
