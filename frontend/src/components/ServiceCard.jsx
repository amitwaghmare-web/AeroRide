import React from 'react';

const ServiceCard = ({ image, icon, title, description }) => {
  return (
    <div className="service-card card">
      {image ? (
        <div className="service-card-media" style={{ backgroundImage: `url(${image})` }} />
      ) : (
        <div className="service-card-icon">{icon}</div>
      )}
      <div className="service-card-body">
        <h3 className="service-card-title">{title}</h3>
        <p className="service-card-desc">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;
