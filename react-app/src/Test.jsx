import React, { useState } from "react";

export default function Test({ model, ...rest }) {
  const [name, setName] = useState("Name");
  const [car, setCar] = useState("");

  function handleInputChange(e) {
    setName(e.target.value);
    console.log("Rendering on: ", name);
  }
  function handleSelectChange(e) {
    console.log("Rendering on 1: ", car);
    setCar(e.target.value);
    let x = e.target.value;
    console.log("Rendering on 2: ", car);
    console.log("Rendering on 3 x: ", x);
  }

  /*************  ✨ Windsurf Command ⭐  *************/
  /**
   * Handles form submission by preventing the default form submission
   * behavior of refreshing the page.
   * @param {Event} e - The form submission event.
   */
  /*******  64684e95-7cbb-4e58-a910-710edc979bf0  *******/
  function handleSubmit(e) {
    e.preventDefault();
  }
  const element = (
    <>
      <ul>
        <li>{model}</li>
        <li>{rest.color}</li>
        <li>{rest.year}</li>
        <li>Slite</li>
      </ul>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="Name">Name: </label>
          <input
            type="text"
            id="Name"
            onChange={handleInputChange}
            value={name}
          />
        </div>
        <div>
          <label htmlFor="selectInput">Car: </label>
          <select id="selectInput" value={car} onChange={handleSelectChange}>
            <option value="Ford">Ford</option>
            <option value="BMW">BMW</option>
            <option value="Audi">Audi</option>
          </select>
        </div>

        <button type="submit">Click Me</button>
      </form>
    </>
  );

  return element;
}
