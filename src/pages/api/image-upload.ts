import { NextApiRequest, NextApiResponse } from 'next';
import cloudinary from 'cloudinary';
import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

// Configure Cloudinary
cloudinary.v2.config({
	cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
	api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
	api_secret: process.env.NEXT_PUBLIC_CLOUDINARY_API_SECRET,
});

// Disable the default body parser
export const config = {
	api: {
		bodyParser: false,
	},
};

// Create a safe temporary directory
function getTempDir() {
	// Use system temp directory or create a temp dir in the project
	const osTempDir = require('os').tmpdir();
	const tempDir = path.join(process.cwd(), 'temp');

	// Prefer system temp directory
	if (fs.existsSync(osTempDir)) {
		return osTempDir;
	}

	// Fallback to project temp directory
	if (!fs.existsSync(tempDir)) {
		fs.mkdirSync(tempDir, { recursive: true });
	}
	return tempDir;
}

async function parseForm(
	req: NextApiRequest
): Promise<{ fields: any; files: any }> {
	return new Promise((resolve, reject) => {
		const tempDir = getTempDir();

		const form = formidable({
			uploadDir: tempDir,
			keepExtensions: true,
			maxFileSize: 10 * 1024 * 1024, // 10MB limit
			filename: (name, ext, part, form) => {
				// Use custom filename if provided, otherwise generate random name
				const customName =
					part.name === 'file' && (form as any).filename
						? (form as any).filename + ext
						: `cloudinary_upload_${Date.now()}_${Math.random()
								.toString(36)
								.substring(2)}${ext}`;
				return customName;
			},
		});

		form.parse(req, (err, fields, files) => {
			if (err) reject(err);
			else resolve({ fields, files });
		});
	});
}

// Helper function to safely delete temporary files
function safeDeleteFile(filePath: string | undefined) {
	if (!filePath) return;

	try {
		if (fs.existsSync(filePath)) {
			fs.unlinkSync(filePath);
		}
	} catch (error) {
		console.error('Error deleting temporary file:', error);
	}
}

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse
) {
	if (req.method !== 'POST') {
		return res.status(405).json({ error: 'Method not allowed' });
	}

	let uploadedFile: formidable.File | undefined;

	try {
		const { fields, files } = await parseForm(req);
		const folder = Array.isArray(fields.folder)
			? fields.folder[0]
			: fields.folder;
		const fileName = Array.isArray(fields.fileName)
			? fields.fileName[0]
			: fields.fileName;
		const file = files.file;

		if (!file) {
			return res.status(400).json({ error: 'Image file is required' });
		}

		if (!folder) {
			return res.status(400).json({ error: 'Folder name is required' });
		}

		// Get the first file if multiple were uploaded
		uploadedFile = Array.isArray(file) ? file[0] : file;

		// Verify the uploadedFile exists and has a filepath
		if (
			!uploadedFile ||
			!uploadedFile.filepath ||
			!fs.existsSync(uploadedFile.filepath)
		) {
			throw new Error('Temporary file was not created properly');
		}

		// Prepare upload options
		const uploadOptions: cloudinary.UploadApiOptions = {
			folder: folder,
			resource_type: 'auto',
		};

		// Use custom filename if provided
		if (fileName) {
			uploadOptions.public_id = `${folder}/${fileName}`;
		}

		// Upload to Cloudinary using file path
		const uploadResponse = await cloudinary.v2.uploader.upload(
			uploadedFile.filepath,
			uploadOptions
		);

		res.status(200).json({
			success: true,
			data: {
				public_id: uploadResponse.public_id,
				url: uploadResponse.secure_url,
				format: uploadResponse.format,
				bytes: uploadResponse.bytes,
				width: uploadResponse.width,
				height: uploadResponse.height,
			},
		});
	} catch (error) {
		console.error('Upload error:', error);

		res.status(500).json({
			success: false,
			error: 'Upload failed',
			details: error instanceof Error ? error.message : 'Unknown error',
		});
	} finally {
		// Always clean up the temporary file
		if (uploadedFile?.filepath) {
			safeDeleteFile(uploadedFile.filepath);
		}
	}
}
