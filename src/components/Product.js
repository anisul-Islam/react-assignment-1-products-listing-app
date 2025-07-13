/* eslint-disable react/prop-types */
import React from 'react';

const Product = (props) => {
  const { image, title, price, description, rating } = props.product;
  return (
    <article className="product">
      <img src={image} alt="image" />
      <div className="product__details">
        <h4 className="product__title">{title}</h4>
        <p className="product__price">{price}</p>
        <p className="product__rating">{rating.rate}</p>
        <p className="product__desc">{description}</p>
        <button className="product__btn btn">Add to cart</button>
      </div>
    </article>
  );
};

export default Product;
