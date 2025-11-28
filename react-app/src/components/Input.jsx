import React, { useState } from "react";
import "../LoanForm.css";

function Input({ labelName, type, name, value, handleChange }) {
  return (
    <>
      <label htmlFor={name} className="label">
        {labelName}
      </label>
      <input
        id={name}
        className="input"
        name={name}
        type={type}
        value={type !== "checkbox" && value}
        checked={type === "checkbox" && value}
        onChange={(e) => handleChange(e)}
      />
    </>
  );
}

export default Input;
