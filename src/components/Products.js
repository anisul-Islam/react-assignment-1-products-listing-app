/* eslint-disable react/prop-types */
import React from 'react';
import Product from './Product';

const Products = ({ products }) => {
  return (
    <div className="products">
      {products.map(({ id, title, price, description, category, image, rating }) => {
        return (
          <Product
            key={id}
            title={title}
            price={price}
            description={description}
            category={category}
            image={image}
            rating={rating.rate}
          />
        );
      })}
    </div>
  );
};

export default Products;
