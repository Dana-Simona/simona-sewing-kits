import { NextApiRequest, NextApiResponse } from 'next';
const { Pool } = require('pg');

const pool = new Pool({
	user: process.env.NEXT_PUBLIC_DB_USER,
	host: process.env.NEXT_PUBLIC_DB_HOST,
	database: process.env.NEXT_PUBLIC_DB_NAME,
	password: String(process.env.NEXT_PUBLIC_DB_PASSWORD),
	port: parseInt(process.env.NEXT_PUBLIC_DB_PORT || '5432', 10),
});

const getHandler = async (req: NextApiRequest, res: NextApiResponse) => {
	if (req.method !== 'POST') {
		return res.status(405).json({ error: 'Method not allowed' });
	}

	const { table, where } = req.body;

	if (!table) {
		return res.status(400).json({ error: 'Table name is required' });
	}

	try {
		let query = `SELECT * FROM ${table}`;
		const params: any[] = [];

		if (where && Object.keys(where).length > 0) {
			const conditions = Object.keys(where)
				.map((key, index) => {
					const value = where[key];
					if (Array.isArray(value)) {
						// Handle array values with PostgreSQL's ANY
						params.push(value);
						return `${key} = ANY($${index + 1})`;
					} else {
						// Handle scalar values
						params.push(value);
						return `${key} = $${index + 1}`;
					}
				})
				.join(' AND ');

			query += ` WHERE ${conditions}`;
		}

		const result = await pool.query(query, params);
		res.status(200).json(result.rows);
	} catch (error) {
		console.error('Error fetching data:', error);
		res.status(500).json({ error: 'Internal Server Error' });
	}
};

export default getHandler;
