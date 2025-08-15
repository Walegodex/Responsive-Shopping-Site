import React from 'react'
import ProductCard from '../components/ProductCard';

const ProductData = [
    {
      img: "/crocs.jpg",
      title: "Crocs",
      desc: "Pure Rubber with Foam in it",
      rating: 3,
      price: "$30",
    },
    {
      img: "/joggers.jpg",
      title: "Joggers",
      desc: "A new design Model",
      rating: 4,
      price: "$15",
    },
    {
      img: "/clock.jpg",
      title: "Digital clock",
      desc: "A modern clock",
      rating: 5,
      price: "$100",
    },
    {
      img: "/1.jpg",
      title: "A Manly Shirt",
      desc: "Cotton in Quality",
      rating: 4,
      price: "$60",
    },
    {
      img: "/jack.jpg",
      title: "A Slick Jacket",
      desc: "Slick Quality",
      rating: 4,
      price: "$60",
    },
    {
      img: "/sneakers.png",
      title: "Nike Air",
      desc: "Sping Up",
      rating: 4,
      price: "$160",
    },
    {
      img: "/watches.png",
      title: "Rolex Band",
      desc: "Basic $ Simple",
      rating: 4,
      price: "$100",
    },
     {
      img: "/se.jpg",
      title: "Cotton Sweater",
      desc: "Very Light",
      rating: 4,
      price: "$50",
    },
  ]

const NewProduct = () => {
  return (
    <div>
      <div className='container pt-16 '>
        <h2 className='font-medium text-2xl pb-4 ml-28'>New Products</h2>


         <div className='grid grid-cols-1 place-items-center sm:place-items-start sm:grid-cols-2
         lg:grid-cols-3 xl:grid-cols-4 gap-10 xl:gap-x-20 xl:gap-y-10'>


  {ProductData.map((item, index) => (
    <ProductCard 
    key={index}
    img={item.img}
    title={item.title}
    desc={item.desc}
    rating={item.rating}
    price={item.price} 
    />
))}



         </div>


      </div>
    </div>
  )
}

export default NewProduct
