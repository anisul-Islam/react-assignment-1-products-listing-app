/* eslint-disable react/prop-types */
import React from 'react';

const Product = (props) => {
  const { title, price, description, category, image, rating } = props;
  return (
    <article className="product">
      <img src={image} alt={title} className="img" />
      <div className="product__details">
        <h4 className="product__title">{title}</h4>
        <p className="product__category">Category: {category}</p>
        <p className="product__price">Price: $ {price}</p>
        <p className="product__rating">Rating: {rating}/5</p>
        <p className="product__desc">Description: {description}</p>
        <button className="product__btn btn">Add to cart</button>
      </div>
    </article>
  );
};

export default Product;
