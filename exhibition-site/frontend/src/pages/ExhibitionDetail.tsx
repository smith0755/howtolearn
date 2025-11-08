import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getExhibitionDetail } from '../services/api';
import './ExhibitionDetail.css';

const ExhibitionDetail = () => {
    const { id } = useParams();
    const [exhibition, setExhibition] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchExhibitionDetail = async () => {
            try {
                const data = await getExhibitionDetail(id);
                setExhibition(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchExhibitionDetail();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="exhibition-detail">
            {exhibition ? (
                <>
                    <h1>{exhibition.name}</h1>
                    <p><strong>Date:</strong> {exhibition.date}</p>
                    <p><strong>Location:</strong> {exhibition.location}</p>
                    <p><strong>Description:</strong> {exhibition.description}</p>
                    <p><strong>Type:</strong> {exhibition.type}</p>
                </>
            ) : (
                <div>No exhibition found.</div>
            )}
        </div>
    );
};

export default ExhibitionDetail;