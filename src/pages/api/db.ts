import { NextApiRequest, NextApiResponse } from 'next';
const { Client } = require('pg');

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
	const client = new Client({
		user: process.env.NEXT_PUBLIC_DB_USER,
		password: String(process.env.NEXT_PUBLIC_DB_PASSWORD),
		host: process.env.NEXT_PUBLIC_DB_HOST,
		port: parseInt(process.env.NEXT_PUBLIC_DB_PORT || '5432', 10),
		database: process.env.NEXT_PUBLIC_DB_NAME,
	});

	const { table, ...filters } = req.query;

	try {
		await client.connect();

		if (!table) {
			return res.status(400).json({ error: 'Table name is required' });
		}

		switch (req.method) {
			case 'GET': {
				const conditions = Object.entries(filters)
					.map(([key, value], index) => {
						if (Array.isArray(value)) {
							return `${key} = ANY($${index + 1})`;
						}
						return `${key} = $${index + 1}`;
					})
					.join(' AND ');

				const values = Object.values(filters);

				const query = `SELECT * FROM ${table}${conditions ? ` WHERE ${conditions}` : ''}`;
				const result = await client.query(query, values);
				res.status(200).json(result.rows);
				break;
			}

			case 'PUT': {
				if (!filters.id) {
					return res.status(400).json({ error: 'ID is required for updates' });
				}

				const setClause = Object.keys(req.body)
					.map((key, index) => `${key} = $${index + 1}`)
					.join(', ');

				const conditions = Object.entries(filters)
					.map(([key, value], index) => `${key} = $${Object.keys(req.body).length + index + 1}`)
					.join(' AND ');

				const values = [...Object.values(req.body), ...Object.values(filters)];

				const updateQuery = `UPDATE ${table} SET ${setClause} WHERE ${conditions} RETURNING *`;
				const updateResult = await client.query(updateQuery, values);
				res.status(200).json(updateResult.rows[0]);
				break;
			}

			default:
				res.setHeader('Allow', ['GET', 'PUT']);
				res.status(405).end(`Method ${req.method} Not Allowed`);
		}
	} catch (err: any) {
		console.error('Error connecting to PostgreSQL database', err);
		res.status(500).json({ error: 'Error connecting to PostgreSQL database', details: err.message });
	} finally {
		await client.end();
	}
};

export default handler;
