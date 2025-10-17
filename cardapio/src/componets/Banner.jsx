import React from "react";
import ImgRestaurant from "../assets/hashtaurante.webp";


const Banner = () => {
  return (
    <div>
      <div className="banner">
        <img src={ImgRestaurant} alt="Restaurnt Image" />
      </div>
    </div>
  );
};

export default Banner;
