"use client";

import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { title } from 'process';
import Slide from "./Slide"
const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    pauseOnHover: false,
  };
  
  const slideData = [
    {
      id: 0,
      img: "/charles-etoroma-k78R0lDxd48-unsplash.jpg",
      title: "Trending Items",
      mainTitle: "WOMEN LATEST FASHION SALE",
      price: "$20",
    },
    {
      id: 1,
      img: "/ravi-sharma-AQpiNj8_LIk-unsplash.jpg",
      title: "Trending Accessories",
      mainTitle: "MODERN SUNGLASSES",
      price: "$15",
    },
    {
      id: 2,
      img: "/freestocks-_3Q3tsJ01nc-unsplash.jpg",
      title: "Sale Offer",
      mainTitle: "NEW FASHION SUMMER SALE",
      price: "$30",
    },

  ]
  return <div>
    <div className='container pt-6 lg:pt-0'>
      <Slider {...settings}>
        {slideData.map((item) => (<Slide key={item.id}
        img={item.img}
        title={item.title}
        mainTitle={item.mainTitle}
        price={item.price} />
      ))}
      </Slider>
    </div>
  </div>
};
export default Hero;