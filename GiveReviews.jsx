import React, { useState } from "react";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";

const GiveReviews = ({ serialNumber, reviewData, onSubmitReview }) => {
  const [showWarning, setShowWarning] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    rating: 0,
  });

  const existingReview = reviewData && reviewData[serialNumber];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRatingChange = (ratingValue) => {
    setFormData({ ...formData, rating: ratingValue });
  };

  const handleSubmit = (e, close) => {
    e.preventDefault();
    if (formData.name && formData.review && formData.rating > 0) {
      setShowWarning(false);
      if (onSubmitReview) {
        onSubmitReview(serialNumber, formData);
      }
      close();
    } else {
      setShowWarning(true);
    }
  };

  return (
    <div>
      {existingReview ? (
        <button className="btn btn-secondary" disabled>
          Review Given
        </button>
      ) : (
        <Popup
          trigger={
            <button className="btn btn-primary" disabled={Boolean(existingReview)}>
              Click Here
            </button>
          }
          modal
          nested
        >
          {(close) => (
            <div className="modal-content" style={{ padding: "20px" }}>
              <form onSubmit={(e) => handleSubmit(e, close)}>
                <h2>Give Your Review</h2>
                {showWarning && (
                  <p className="warning" style={{ color: "red" }}>
                    Please fill out all fields and select a rating.
                  </p>
                )}

                <div className="form-group">
                  <label htmlFor="name">Name:</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="review">Review:</label>
                  <textarea
                    id="review"
                    name="review"
                    value={formData.review}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Rating:</label>
                  <div>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        onClick={() => handleRatingChange(star)}
                        style={{
                          cursor: "pointer",
                          color: star <= formData.rating ? "#FFD700" : "#CCCCCC",
                          fontSize: "24px",
                          marginRight: "5px",
                        }}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </form>
            </div>
          )}
        </Popup>
      )}
    </div>
  );
};

export default GiveReviews;
