import React from 'react';
import { Rating } from 'react-simple-star-rating'; 

const ListReviews = ({reviews}) => {
    return (
         <div className="reviews w-75">
      <h3>Other's Reviews:</h3>
      <hr />
      {reviews?.map((reviews) => (
        <div key={reviews?._id} className="review-card my-3">
        <div className="row">
          <div className="col-1">
            <img
              src={ reviews?.user?.avatar ? reviews?.user?.avatar?.url :"../images/default_avatar.jpg"}
              alt="User Name"
              width="50"
              height="50"
              className="rounded-circle"
            />
          </div>
          <div className="col-11">
           <Rating
                key={reviews?.rating}
                initialValue={reviews?.rating}
                fillColor="#ffb829"
                emptyColor="#e4e5e9"
                readonly={true}
                allowFraction={true}
            />
            <p className="review_user">by {reviews.user?.name}</p>
            <p className="review_comment">{reviews?.comment}</p>
          </div>
        </div>
        <hr />
        </div>
      ))}
      {/* <!-- Repeat the above structure for each review --> */}
    </div>
    );
}

export default ListReviews;