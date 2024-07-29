import { useState } from 'react';

const useUpdateData = <T,>(table: string) => {
    const [data, setData] = useState<T | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const updateData = async (id: string | number, update: Partial<T>) => {
        setLoading(true);
        try {
            const response = await fetch(`/api/db?table=${table}&id=${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(update),
            });

            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }

            const result = await response.json();
            setData(result);
        } catch (error: any) {
            console.error('Update failed:', error);
            setError('Failed to update data');
        } finally {
            setLoading(false);
        }
    };

    return { data, error, loading, updateData };
};

export default useUpdateData;
