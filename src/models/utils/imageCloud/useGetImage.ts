import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

interface ImageResource {
	public_id: string;
	url: string;
	format: string;
	bytes: number;
	width: number;
	height: number;
	created_at: string;
}

interface FetchImagesResponse {
	success: boolean;
	data?: {
		resources: ImageResource[];
		next_cursor?: string;
	};
	error?: string;
}

interface UseGetImageProps {
	folderName: string;
	enabled?: boolean;
	maxResults?: number;
}

export const useGetImage = ({
	folderName,
	enabled = true,
	maxResults = 50,
}: UseGetImageProps) => {
	const [nextCursor, setNextCursor] = useState<string | undefined>();

	const {
		data,
		error,
		isLoading,
		isError,
		refetch,
		isFetching,
	} = useQuery({
		queryKey: ['images', folderName, maxResults, nextCursor],
		queryFn: async (): Promise<FetchImagesResponse> => {
			const params = new URLSearchParams({
				folder: folderName,
				maxResults: maxResults.toString(),
				...(nextCursor && { nextCursor }),
			});

			const response = await axios.get<FetchImagesResponse>(
				`/api/image-fetch?${params}`
			);

			return response.data;
		},
		enabled: enabled && !!folderName,
		staleTime: 5 * 60 * 1000, // 5 minutes
	});

	// Reset next cursor when folderName changes
	useEffect(() => {
		setNextCursor(undefined);
	}, [folderName]);

	const loadMore = () => {
		if (data?.data?.next_cursor) {
			setNextCursor(data.data.next_cursor);
		}
	};

	const reset = () => {
		setNextCursor(undefined);
		refetch();
	};

	const images = data?.data?.resources || [];

	return {
		images,
		isLoading,
		isFetching,
		isError,
		error: isError ? (error as Error)?.message : null,
		hasNextPage: !!data?.data?.next_cursor,
		loadMore,
		refetch: reset,
		reset,
	};
};

// Hook for fetching a single image by public ID
export const useGetImageById = (publicId?: string) => {
	return useQuery({
		queryKey: ['image', publicId],
		queryFn: async (): Promise<string> => {
			if (!publicId) throw new Error('Public ID is required');

			// This would generate the Cloudinary URL directly
			const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
			return `https://res.cloudinary.com/${cloudName}/image/upload/${publicId}`;
		},
		enabled: !!publicId,
		staleTime: Infinity, // Images don't change often
	});
};
