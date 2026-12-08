import React, { useState } from "react";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";

const GiveReviews = ({ serialNumber, doctorName, doctorSpeciality }) => {
  const [showWarning, setShowWarning] = useState(false);
  const [submittedReviews, setSubmittedReviews] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    rating: 0,
  });

  const reviewKey = serialNumber || doctorName || "default";
  const hasSubmittedReview = Boolean(submittedReviews[reviewKey]);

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
      setSubmittedReviews((prevReviews) => ({
        ...prevReviews,
        [reviewKey]: {
          name: formData.name,
          review: formData.review,
          rating: formData.rating,
          doctorName,
          doctorSpeciality,
        },
      }));
      close();
    } else {
      setShowWarning(true);
    }
  };

  return (
    <div className="give-reviews-container">
      {hasSubmittedReview ? (
        <button type="button" className="btn btn-secondary" disabled>
          Review Given
        </button>
      ) : (
        <Popup
          trigger={
            <button
              type="button"
              className="btn btn-primary"
              disabled={hasSubmittedReview}
            >
              Give Review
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
                  <label>
                    Rating ({formData.rating > 0 ? `${formData.rating} / 5` : "Select 1 to 5"}):
                  </label>
                  <div className="star-rating">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        aria-label={`Rate ${star} out of 5`}
                        onClick={() => handleRatingChange(star)}
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          color: star <= formData.rating ? "#FFD700" : "#CCCCCC",
                          fontSize: "24px",
                          marginRight: "4px",
                        }}
                      >
                        ★ {star}
                      </button>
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

      {hasSubmittedReview && (
        <div className="submitted-review-summary" style={{ marginTop: "8px" }}>
          <p>
            <strong>{submittedReviews[reviewKey].name}</strong> (
            {submittedReviews[reviewKey].rating}/5):{" "}
            {submittedReviews[reviewKey].review}
          </p>
        </div>
      )}
    </div>
  );
};

export default GiveReviews;
