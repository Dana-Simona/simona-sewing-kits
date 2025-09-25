import { NextApiRequest, NextApiResponse } from 'next';
import cloudinary from 'cloudinary';

// Configure Cloudinary
cloudinary.v2.config({
	cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
	api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
	api_secret: process.env.NEXT_PUBLIC_CLOUDINARY_API_SECRET,
});

interface FetchImagesResponse {
	resources: Array<{
		public_id: string;
		url: string;
		format: string;
		bytes: number;
		width: number;
		height: number;
		created_at: string;
	}>;
	next_cursor?: string;
}

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse
) {
	if (req.method !== 'GET') {
		return res.status(405).json({ error: 'Method not allowed' });
	}

	try {
		const { folder, nextCursor, maxResults = 50 } = req.query;

		if (!folder) {
			return res.status(400).json({ error: 'Folder name is required' });
		}

		const options: any = {
			type: 'upload',
			prefix: folder,
			max_results: parseInt(maxResults as string) || 50,
			resource_type: 'image',
		};

		if (nextCursor) {
			options.next_cursor = nextCursor;
		}

		const result = await cloudinary.v2.api.resources(options);

		const response: FetchImagesResponse = {
			resources: result.resources.map((resource: any) => ({
				public_id: resource.public_id,
				url: resource.secure_url,
				format: resource.format,
				bytes: resource.bytes,
				width: resource.width,
				height: resource.height,
				created_at: resource.created_at,
			})),
			next_cursor: result.next_cursor,
		};

		res.status(200).json({
			success: true,
			data: response,
		});
	} catch (error) {
		console.error('Fetch images error:', error);
		res.status(500).json({
			success: false,
			error: 'Failed to fetch images',
			details: error instanceof Error ? error.message : 'Unknown error',
		});
	}
}
