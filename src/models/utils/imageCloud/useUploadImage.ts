import { useState } from 'react';
import axios from 'axios';

interface UploadImageResponse {
	success: boolean;
	data?: {
		public_id: string;
		url: string;
		format: string;
		bytes: number;
		width: number;
		height: number;
	};
	error?: string;
	details?: string;
}

interface UseUploadImageProps {
	onSuccess?: (data: UploadImageResponse['data']) => void;
	onError?: (error: string) => void;
}

export const useUploadImage = ({
	onSuccess,
	onError,
}: UseUploadImageProps = {}) => {
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [data, setData] = useState<UploadImageResponse['data'] | null>(null);

	const uploadImage = async (
		imageFile: File,
		folderName: string,
		fileName?: string
	) => {
		setIsLoading(true);
		setError(null);

		try {
			// Create FormData
			const formData = new FormData();
			formData.append('file', imageFile);
			formData.append('folder', folderName);

			// Add custom filename if provided
			if (fileName) {
				formData.append('fileName', fileName);
			}

			const response = await axios.post<UploadImageResponse>(
				'/api/image-upload',
				formData,
				{
					headers: {
						'Content-Type': 'multipart/form-data',
					},
					timeout: 30000, // 30 second timeout
				}
			);

			if (response.data.success && response.data.data) {
				setData(response.data.data);
				onSuccess?.(response.data.data);
				return response.data;
			} else {
				throw new Error(response.data.error || 'Upload failed');
			}
		} catch (err) {
			const errorMessage = axios.isAxiosError(err)
				? err.response?.data?.error ||
				  err.response?.data?.details ||
				  err.message
				: err instanceof Error
				? err.message
				: 'Upload failed';

			setError(errorMessage);
			onError?.(errorMessage);
			return { success: false, error: errorMessage };
		} finally {
			setIsLoading(false);
		}
	};

	const reset = () => {
		setData(null);
		setError(null);
		setIsLoading(false);
	};

	return {
		uploadImage,
		isLoading,
		error,
		data,
		reset,
	};
};
