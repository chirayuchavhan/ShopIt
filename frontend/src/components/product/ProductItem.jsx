import React from 'react';
import {Link} from "react-router-dom";
import { Rating } from 'react-simple-star-rating';
const ProductItem = ({ product }) => {
    return (
        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm border-1 rounded-3">
                                    <div className="card-img-container p-3">
                                        <img
                                            className="card-img-top mx-auto d-block"
                                            src={product?.images[0] ? product?.images[0]?.url : 'images/default_product.png'}
                                            alt={product?.name}
                                            style={{
                                                maxHeight: '200px',
                                                objectFit: 'contain',
                                                width: '100%'
                                            }}
                                        />
                                    </div>
                                    <div className="card-body d-flex flex-column p-3">
                                        <h5 className="card-title mb-2">
                                             
                                            <Link to={`/product/${product?._id}`}
                                                className="text-decoration-none text-dark"
                                            >
                                                {product?.name}
                                            </Link>
                                        </h5>
                                        
                                        <div className="ratings mb-2">
                                            <Rating
                                                initialValue={product?.ratings}
                                                fillColor="#ffb829"
                                                emptyColor="#e4e5e9"
                                                size={22}
                                                readonly={true}
                                                allowFraction={true}
                                            />
                                            <span 
                                                id="no_of_reviews" 
                                                className="text-muted ms-2 small"
                                            >
                                                {product?.numOfReviews}
                                            </span>
                                        </div>
                                        
                                        <p className="card-text fw-bold text-primary mb-3">
                                            ${product?.price}
                                        </p>
                                        
                                        <Link 
                                            to={`/product/${product?._id}`} 
                                            id="view_btn" 
                                            className="btn btn-sm mt-auto"
                                        >
                                            View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
    );
}

export default ProductItem;