import React, { useEffect, useState } from 'react';
import { fetchExhibitions } from '../services/api';
import './CalendarView.css';

const CalendarView = () => {
    const [exhibitions, setExhibitions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadExhibitions = async () => {
            try {
                const data = await fetchExhibitions();
                setExhibitions(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadExhibitions();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="calendar-view">
            <h2>Exhibition Calendar</h2>
            <div className="calendar-grid">
                {exhibitions.map((exhibition) => (
                    <div key={exhibition.id} className="calendar-item">
                        <h3>{exhibition.name}</h3>
                        <p>{exhibition.date}</p>
                        <p>{exhibition.location}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CalendarView;