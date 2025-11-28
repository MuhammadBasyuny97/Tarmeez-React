import React, { useState } from "react";
import "../LoanForm.css";

function Modal({ message, showModal, success }) {
  return (
    showModal && (
      <div className="modal">
        <div className="modal-content">
          <h1 style={{ color: success ? "green" : "red" }}>{message}</h1>
        </div>
      </div>
    )
  );
}

export default Modal;
