import React, { useState } from "react";
import "./DoctorCard.css";
import AppointmentForm from "../AppointmentForm/AppointmentForm";

const DoctorCard = ({
  name,
  speciality,
  experience,
  ratings,
  profilePic,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [appointments, setAppointments] = useState([]);

  const handleBooking = () => {
    setShowModal(true);
  };

  const handleCancel = (appointmentId) => {
    const updatedAppointments = appointments.filter(
      (appointment) => appointment.id !== appointmentId
    );
    setAppointments(updatedAppointments);
    localStorage.removeItem(name);
  };

  const handleFormSubmit = (appointmentData) => {
    const newAppointment = {
      id: Date.now(),
      doctorName: name,
      doctorSpeciality: speciality,
      ...appointmentData,
    };

    const updatedAppointments = [...appointments, newAppointment];
    setAppointments(updatedAppointments);
    localStorage.setItem(
      "doctorData",
      JSON.stringify({ name, speciality, experience, ratings, profilePic })
    );
    localStorage.setItem(name, JSON.stringify(newAppointment));
    setShowModal(false);
  };

  return (
    <div className="doctor-card-container">
      <div className="doctor-card">
        <div className="doctor-card-image-container">
          {profilePic ? (
            <img
              src={profilePic}
              alt={name}
              className="doctor-card-image"
            />
          ) : (
            <i
              className="fa fa-user-md"
              style={{ fontSize: "4rem", color: "#2190FF" }}
            ></i>
          )}
        </div>

        <div className="doctor-card-details-container">
          <div className="doctor-card-name">{name}</div>
          <div className="doctor-card-speciality">{speciality}</div>
          <div className="doctor-card-experience">
            {experience} years experience
          </div>
          <div className="doctor-card-ratings">
            Rating:{" "}
            {Array.from({ length: ratings || 5 }, (_, index) => (
              <span key={index} style={{ color: "#FFD700" }}>
                ★
              </span>
            ))}
          </div>
        </div>

        <div className="doctor-card-options-container">
          {appointments.length > 0 ? (
            <button
              className="btn btn-danger cancel-appointment-btn"
              onClick={() => handleCancel(appointments[0].id)}
            >
              Cancel Appointment
            </button>
          ) : (
            <button
              className="btn btn-primary book-appointment-btn"
              onClick={handleBooking}
            >
              Book Appointment
            </button>
          )}
        </div>
      </div>

      {appointments.length > 0 && (
        <div className="appointment-details" style={{ marginTop: "10px" }}>
          <h4>Booked Appointment Details</h4>
          {appointments.map((appt) => (
            <div key={appt.id} className="booked-slot">
              <p>
                <strong>Name:</strong> {appt.name}
              </p>
              <p>
                <strong>Phone Number:</strong> {appt.phoneNumber}
              </p>
              {appt.appointmentDate && (
                <p>
                  <strong>Date:</strong> {appt.appointmentDate}
                </p>
              )}
              {appt.appointmentTime && (
                <p>
                  <strong>Time:</strong> {appt.appointmentTime}
                </p>
              )}
              <button
                type="button"
                className="btn btn-sm btn-danger"
                onClick={() => handleCancel(appt.id)}
              >
                Cancel Appointment
              </button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button
              type="button"
              className="close-modal-btn"
              onClick={() => setShowModal(false)}
            >
              ×
            </button>
            <h3>Book Appointment with {name}</h3>
            <AppointmentForm
              doctorName={name}
              doctorSpeciality={speciality}
              onSubmit={handleFormSubmit}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorCard;
