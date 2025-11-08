import React from 'react';

interface ExhibitionCardProps {
  title: string;
  date: string;
  location: string;
  description: string;
  imageUrl: string;
}

const ExhibitionCard: React.FC<ExhibitionCardProps> = ({ title, date, location, description, imageUrl }) => {
  return (
    <div className="exhibition-card">
      <img src={imageUrl} alt={title} className="exhibition-card-image" />
      <div className="exhibition-card-content">
        <h3 className="exhibition-card-title">{title}</h3>
        <p className="exhibition-card-date">{date}</p>
        <p className="exhibition-card-location">{location}</p>
        <p className="exhibition-card-description">{description}</p>
      </div>
    </div>
  );
};

export default ExhibitionCard;