import React from "react";

const MenuCard = ({
  icon,
  title,
  caption,
  buttonLabel,
  onClick,
  iconAlt
}: MenuCardTypes) => {
  return (
    <div className="task-wrapper">
      <div className="image">
        <img src={icon} alt={iconAlt} />
      </div>

      <div className="task-info">
        <h1>{title}</h1>
        <p>{caption}</p>
      </div>

      <button onClick={onClick}>{buttonLabel}</button>
    </div>
  );
};
export default MenuCard;

type MenuCardTypes = {
  icon: string;
  title: string;
  caption: string;
  buttonLabel: string;
  onClick: () => void;
  iconAlt: string
};
