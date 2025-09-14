import { NextApiRequest, NextApiResponse } from 'next';
const { Pool } = require('pg');

const pool = new Pool({
	user: process.env.NEXT_PUBLIC_DB_USER,
	host: process.env.NEXT_PUBLIC_DB_HOST,
	database: process.env.NEXT_PUBLIC_DB_NAME,
	password: String(process.env.NEXT_PUBLIC_DB_PASSWORD),
	port: parseInt(process.env.NEXT_PUBLIC_DB_PORT || '5432', 10),
});

export default async function handler(
	req: NextApiRequest,
	res: NextApiResponse
) {
	if (req.method !== 'POST') {
		return res.status(405).json({ error: 'Method not allowed' });
	}

	const { table, filters } = req.body;

	if (
		!table ||
		!filters ||
		typeof filters !== 'object' ||
		Object.keys(filters).length === 0
	) {
		return res
			.status(400)
			.json({ error: 'Table name and filters are required' });
	}

	try {
		const clauses = [];
		const values = [];
		let placeholderIndex = 1;

		for (const col in filters) {
			const value = filters[col];
			if (Array.isArray(value)) {
				const placeholders = value
					.map(() => `$${placeholderIndex++}`)
					.join(', ');
				clauses.push(`${col} IN (${placeholders})`);
				values.push(...value);
			} else {
				clauses.push(`${col} = $${placeholderIndex++}`);
				values.push(value);
			}
		}

		const whereClause = clauses.join(' AND ');

		const query = `
            DELETE FROM ${table}
            WHERE ${whereClause}
            RETURNING *;
        `;

		const result = await pool.query(query, values);

		if (result.rowCount > 0) {
			res.status(200).json({
				deletedRows: result.rows.length,
				deletedRow: result.rows[0],
			});
		} else {
			res.status(404).json({ error: 'No record found to delete' });
		}
	} catch (error) {
		console.error('Error deleting data:', error);
		res.status(500).json({ error: 'Internal Server Error' });
	}
}
