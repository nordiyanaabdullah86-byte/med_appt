import React, { useState } from "react";
import "./GiveReviews.css";

const GiveReviews = ({ serialNumber, doctorName, doctorSpeciality }) => {
  const [showForm, setShowForm] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [showWarning, setShowWarning] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    rating: 0,
  });

  const handleButtonClick = () => {
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStarClick = (starValue) => {
    setFormData({ ...formData, rating: starValue });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.name && formData.review && formData.rating > 0) {
      setShowWarning(false);
      setSubmittedMessage(
        `Review by ${formData.name}: "${formData.review}" (Rating: ${formData.rating}/5)`
      );
      setIsSubmitted(true);
      setShowForm(false);
    } else {
      setShowWarning(true);
    }
  };

  return (
    <div className="review-container">
      {!showForm ? (
        <button
          className="btn btn-primary"
          onClick={handleButtonClick}
          disabled={isSubmitted}
        >
          {isSubmitted ? "Review Submitted" : "Click Here"}
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="review-form">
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
              disabled={isSubmitted}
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
              disabled={isSubmitted}
              required
            />
          </div>

          <div className="form-group">
            <label>Rating:</label>
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  onClick={() => !isSubmitted && handleStarClick(star)}
                  style={{
                    cursor: isSubmitted ? "not-allowed" : "pointer",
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

          <button
            type="submit"
            className="btn btn-success"
            disabled={isSubmitted}
          >
            Submit
          </button>
        </form>
      )}

      {submittedMessage && (
        <div className="submitted-review" style={{ marginTop: "10px" }}>
          <h3>Submitted Message:</h3>
          <p>{submittedMessage}</p>
        </div>
      )}
    </div>
  );
};

export default GiveReviews;
