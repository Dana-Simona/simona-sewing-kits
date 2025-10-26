import { NextApiRequest, NextApiResponse } from 'next';
const { Pool } = require('pg');

const pool = new Pool({
	user: process.env.NEXT_PUBLIC_DB_USER,
	host: process.env.NEXT_PUBLIC_DB_HOST,
	database: process.env.NEXT_PUBLIC_DB_NAME,
	password: String(process.env.NEXT_PUBLIC_DB_PASSWORD),
	port: parseInt(process.env.NEXT_PUBLIC_DB_PORT || '5432', 10),
});

const infiniteHandler = async (req: NextApiRequest, res: NextApiResponse) => {
	if (req.method !== 'POST') {
		return res.status(405).json({ error: 'Method not allowed' });
	}

	const { table, where, page = 0, pageSize = 20, returnFields } = req.body;

	if (!table) {
		return res.status(400).json({ error: 'Table name is required' });
	}

	try {
		const selectColumns =
			returnFields && returnFields.length > 0
				? returnFields.join(', ')
				: '*';

		let whereClause = '';
		const params: any[] = [];
		let paramIndex = 1;

		if (where && Object.keys(where).length > 0) {
			const conditions = Object.keys(where)
				.map((key) => {
					const value = where[key];

					if (
						typeof value === 'object' &&
						value !== null &&
						!Array.isArray(value)
					) {
						if (value.$overlap) {
							params.push(value.$overlap);
							return `${key} && $${paramIndex++}`;
						} else if (value.$contains) {
							params.push(value.$contains);
							return `${key} @> $${paramIndex++}`;
						} else if (value.$contained) {
							params.push(value.$contained);
							return `${key} <@ $${paramIndex++}`;
						} else if (value.$length) {
							params.push(value.$length);
							return `array_length(${key}, 1) = $${paramIndex++}`;
						} else if (value.$empty) {
							return `${key} = '{}'`;
						} else if (value.$not !== undefined) {
							params.push(value.$not);
							return `${key} <> $${paramIndex++}`;
						}

						params.push(value);
						return `${key} = $${paramIndex++}`;
					}

					if (Array.isArray(value)) {
						params.push(value);
						return `${key} = ANY($${paramIndex++})`;
					}

					params.push(value);
					return `${key} = $${paramIndex++}`;
				})
				.join(' AND ');

			whereClause = `WHERE ${conditions}`;
		}

		const offset = page * pageSize;
		const limit = pageSize;

		const limitParamIndex = paramIndex;
		const offsetParamIndex = paramIndex + 1;

		const countQuery = `SELECT COUNT(*) FROM ${table} ${whereClause}`;
		const countResult = await pool.query(countQuery, params);
		const totalCount = parseInt(countResult.rows[0]?.count || '0');

		const dataQuery = `
            SELECT ${selectColumns} 
            FROM ${table} 
            ${whereClause}
            ORDER BY id ASC 
            LIMIT $${limitParamIndex} OFFSET $${offsetParamIndex}
    `;

		const dataParams = [...params, limit, offset];
		const dataResult = await pool.query(dataQuery, dataParams);

		res.status(200).json({
			data: dataResult.rows,
			pagination: {
				page,
				pageSize,
				totalCount,
				totalPages: Math.ceil(totalCount / pageSize),
				hasNext: offset + pageSize < totalCount,
				hasPrev: page > 0,
			},
		});
	} catch (error) {
		console.error('Error fetching infinite data:', error);
		res.status(500).json({ error: 'Internal Server Error' });
	}
};

export default infiniteHandler;
