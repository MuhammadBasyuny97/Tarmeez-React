import React, { useState } from "react";

export default function Form({ model, ...rest }) {
  const [inputs, setInputs] = useState({
    firstName: "",
    lastName: "",
    generalInfo: "",
    car: "",
    tomato: false,
    onion: false,
    color: "",
  });

  function handleInputChange(e) {
    const target = e.target;
    const { name } = target;
    const value = target.type === "checkbox" ? target.checked : target.value;
    setInputs({ ...inputs, [name]: value });
    console.log("Rendering on: ", name, " is: ", value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Rendering on: ", inputs);
  }
  const element = (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="firstName">First Name: </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            onChange={handleInputChange}
            value={inputs.firstName}
          />
        </div>
        <div>
          <label htmlFor="lastName">Last Name: </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            onChange={handleInputChange}
            value={inputs.lastName}
          />
        </div>
        {/* Controlled Textarea*/}
        <label htmlFor="generalInfo">
          General Info:
          <textarea
            id="generalInfo"
            name="generalInfo"
            value={inputs.generalInfo}
            onChange={handleInputChange}
          />{" "}
        </label>

        {/* Controlled Select Box*/}
        <div>
          <label htmlFor="car">Car: </label>
          <select
            name="car"
            id="car"
            value={inputs.car}
            onChange={handleInputChange}
          >
            <option value="Ford">Ford</option>
            <option value="BMW">BMW</option>
            <option value="Audi">Audi</option>
          </select>
        </div>
        {/* Controlled CheckBox*/}
        <div>
          <label htmlFor="tomato">Tomato: </label>
          <input
            type="checkbox"
            name="tomato"
            id="tomato"
            checked={inputs.tomato}
            onChange={handleInputChange}
          />
          <label htmlFor="onion">Onion: </label>
          <input
            type="checkbox"
            name="onion"
            id="onion"
            checked={inputs.onion}
            onChange={handleInputChange}
          />
        </div>

        {/* Controlled Radio Button */}
        <div>
          <p>Select Your Favorite Color</p>
          <label>
            Red:
            <input
              type="radio"
              name="color"
              value="red"
              checked={inputs.color === "red"}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Green:
            <input
              type="radio"
              name="color"
              value="green"
              checked={inputs.color === "green"}
              onChange={handleInputChange}
            />
          </label>
          <br />
          <label>
            Blue:
            <input
              type="radio"
              name="color"
              value="blue"
              checked={inputs.color === "blue"}
              onChange={handleInputChange}
            />
          </label>
        </div>

        <button type="submit">Click Me</button>
      </form>
    </>
  );

  return element;
}
