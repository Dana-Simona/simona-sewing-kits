import React, { useState } from 'react';

import { Button } from '@/commons/button/button';
import { useUploadImage } from '@/models/utils/imageCloud/useUploadImage';

import { Label } from '../ui/label';
import { Input } from '../ui/input';

// This component uses the TanStack Query hook to handle image uploads.
const ImageUploader = () => {
	const [file, setFile] = useState(null);
	const [folder, setFolder] = useState('');
	const { mutate, isPending, data } = useUploadImage();

	// Handle file selection from the input.
	const handleFileChange = (e: any) => {
		if (e.target.files && e.target.files.length > 0) {
			setFile(e.target.files[0]);
		}
	};

	// Handle folder name input.
	const handleFolderChange = (e: any) => {
		setFolder(e.target.value);
	};

	// Handle the form submission.
	const handleSubmit = (e: any) => {
		e.preventDefault();
		if (!file || !folder) {
			alert('Please select a file and enter a folder name.');
			return;
		}
		// Call the mutate function with both the file and the folder name.
		mutate({ file, folder });
	};

	return (
		<div className='flex flex-col items-center justify-center p-8 bg-gray-50 rounded-lg shadow-md max-w-md mx-auto space-y-4'>
			<h2 className='text-2xl font-bold text-gray-800'>
				Upload Image to Cloudinary
			</h2>
			<form
				onSubmit={handleSubmit}
				className='w-full space-y-4'
			>
				<div className='space-y-2'>
					<Label htmlFor='folder'>Folder Name</Label>
					<Input
						id='folder'
						type='text'
						value={folder}
						onChange={handleFolderChange}
						placeholder='e.g., product-images'
					/>
				</div>
				<div className='space-y-2'>
					<Label htmlFor='file'>Select File</Label>
					<Input
						id='file'
						type='file'
						onChange={handleFileChange}
						className='cursor-pointer'
					/>
				</div>
				<Button
					type='submit'
					disabled={isPending}
					className='w-full'
				>
					{isPending ? 'Uploading...' : 'Upload Image'}
				</Button>
			</form>

			{/* Display the uploaded image if the data is available */}
			{data?.imageUrl && (
				<div className='text-center mt-6 p-4 bg-white rounded-lg border border-gray-200'>
					<h3 className='text-lg font-semibold text-gray-700'>
						Uploaded Successfully!
					</h3>
					<p className='text-sm text-gray-500 break-all mb-2'>
						{data.imageUrl}
					</p>
					<img
						src={data.imageUrl}
						alt='Uploaded'
						className='mt-2 rounded-md object-contain max-h-60 mx-auto'
					/>
				</div>
			)}
		</div>
	);
};

export default ImageUploader;
