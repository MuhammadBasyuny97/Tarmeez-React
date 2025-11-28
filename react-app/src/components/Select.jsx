import React, { useState } from "react";
import "../LoanForm.css";

function Select({ labelName, name, value, handleChange }) {
  return (
    <>
      <label htmlFor={name} className="label">
        {labelName}
      </label>
      <select
        id={name}
        className="input"
        name={name}
        value={value}
        onChange={(e) => handleChange(e)}
      >
        <option value={"less than 500$"}>less than 500$</option>
        <option value={"between 500$ and 2000$"}>between 500$ and 2000$</option>
        <option value={"above 2000$"}>above 2000$</option>
      </select>
    </>
  );
}

export default Select;
