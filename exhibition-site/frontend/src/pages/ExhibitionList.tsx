import React, { useEffect, useState } from 'react';
import { ExhibitionCard } from '../components/ExhibitionCard';
import { fetchExhibitions } from '../services/api';
import './ExhibitionList.css';

const ExhibitionList = () => {
    const [exhibitions, setExhibitions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getExhibitions = async () => {
            try {
                const data = await fetchExhibitions();
                setExhibitions(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getExhibitions();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="exhibition-list">
            <h1>Exhibition List</h1>
            <div className="exhibition-cards">
                {exhibitions.map((exhibition) => (
                    <ExhibitionCard key={exhibition.id} exhibition={exhibition} />
                ))}
            </div>
        </div>
    );
};

export default ExhibitionList;