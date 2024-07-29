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

	const { table, id } = req.query;

	try {
		await client.connect();

		switch (req.method) {
			case 'GET':
				let query;
				if (id) {
					query = `SELECT * FROM ${table} WHERE id = $1`;
				} else {
					query = `SELECT * FROM ${table}`;
				}

				const values = id ? [id] : [];
				const result = await client.query(query, values);
				res.status(200).json(result.rows);
				break;

			case 'PUT':
				const updateQuery = `UPDATE ${table} SET ${Object.keys(req.body)
					.map((key, index) => `${key} = $${index + 1}`)
					.join(', ')} WHERE id = $${Object.keys(req.body).length + 1} RETURNING *`;
				const updateValues = [...Object.values(req.body), id];
				const updateResult = await client.query(updateQuery, updateValues);
				res.status(200).json(updateResult.rows[0]);
				break;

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
