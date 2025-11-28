import React, { useEffect, useState } from "react";
import "./LoanForm.css";
import Input from "./components/Input";
import Select from "./components/Select";
import Modal from "./components/Modal";

function LoanForm() {
  const [formInputs, setFormInputs] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    employee: false,
    salary: "between 500$ and 2000$",
  });
  /*const [buttonIsDisabled, setButtonIsDisabled] = useState(true);*/ //Don't Define new state to apply the single source of truth
  const [showModal, setShowModal] = useState(false);
  const [formStatus, setFormStatus] = useState({
    status: false,
    errorMessage: "",
    /*{
      name: false,
      phoneNumber: `Phone Number must be between 10 - 12 digits`,
      age: `Age is not Allowed`,
      salary: false,
      employee: false,
    }*/
  });

  /* useEffect(() => {
    let disabled = true;
    for (const key in formInputs) {
      if (formInputs[key] === "" || formInputs[key] === undefined) {
        disabled = true;
        break;
      } else {
        disabled = false;
      }
    }
    setButtonIsDisabled(disabled);
  }, [formInputs]);*/

  function handleInputChange(e) {
    const { name } = e.target;
    const value =
      e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormInputs({ ...formInputs, [name]: value });
  }
  function handleSubmitClick(e) {
    e.preventDefault();
    setShowModal(true);
    console.log("Btn-Clicked");
    //Validate form

    //Validate Age
    let age = formInputs.age;
    age = parseInt(age);
    const isAgeValid = age >= 18 && age <= 100;

    //Validate Phone Number
    let phoneNumber = formInputs.phoneNumber;
    let length = phoneNumber.length;
    const isPhoneNumberValid = length >= 10 && length <= 12;

    //Validate Employee
    const isEmployeeValid = formInputs.employee;

    //Validate Salary
    const isSalaryValid = formInputs.salary;

    if (isPhoneNumberValid === false) {
      setFormStatus({
        status: false,
        errorMessage: `Phone Number must be between 10 - 12 digits`,
      });
    } else if (isAgeValid === false) {
      setFormStatus({
        status: false,
        errorMessage: "Age is not Allowed, it must be between 18 - 100",
      });
    } else if (isEmployeeValid === false) {
      setFormStatus({
        status: false,
        errorMessage: `You are not an Employee`,
      });
    } else if (isSalaryValid === "less than 500$") {
      setFormStatus({
        status: false,
        errorMessage: `Salary must be between 500$ and 2000$`,
      });
    } else {
      setFormStatus({
        status: true,
        errorMessage: "",
      });
    }

    if (formStatus.status === true) {
      console.log("Form Submitted Successfully: ");
    } else {
      console.log(formStatus.errorMessage);
    }
  }
  function handleDivClicked() {
    if (showModal) {
      console.log("Div Clicked");
      setShowModal(false);
    }
  }
  let btnIsDisabled =
    formInputs.name === "" ||
    formInputs.phoneNumber === "" ||
    formInputs.age === "";
  return (
    <div className="flex" onClick={handleDivClicked}>
      <form className="flex form" onSubmit={(e) => handleSubmitClick(e)}>
        <h1 className="heading" style={{ color: "white", textAlign: "center" }}>
          Requesting a Loan{" "}
        </h1>

        <hr className="hr" />
        {/* Name */}

        <Input
          labelName="Name"
          type="text"
          name="name"
          value={formInputs.name}
          handleChange={handleInputChange}
          formStatus={formStatus}
          setFormStatus={setFormStatus}
        />
        {/* Phone Number */}

        <Input
          type={"text"}
          labelName={"Phone Number"}
          name={"phoneNumber"}
          value={formInputs.phoneNumber}
          handleChange={handleInputChange}
          formStatus={formStatus}
          setFormStatus={setFormStatus}
        />
        {/* Age */}

        <Input
          type={"text"}
          labelName={"Age"}
          name={"age"}
          value={formInputs.age}
          handleChange={handleInputChange}
          formStatus={formStatus}
          setFormStatus={setFormStatus}
        />
        {/* Employee */}

        <Input
          type={"checkbox"}
          labelName={"Are you an employee ?"}
          name={"employee"}
          checked={formInputs.employee}
          handleChange={handleInputChange}
          formStatus={formStatus}
          setFormStatus={setFormStatus}
        />
        {/* Salary */}

        <Select
          labelName={"Salary"}
          name={"salary"}
          value={formInputs.salary}
          handleChange={handleInputChange}
        />
        <div className="submit-button">
          <button
            className={btnIsDisabled ? "buttonDisabled" : "buttonEnabled"}
            type="submit"
            disabled={btnIsDisabled}
          >
            Submit
          </button>
        </div>
      </form>

      <Modal
        message={
          formStatus.status
            ? "Form Submitted Successfully"
            : formStatus.errorMessage
        }
        showModal={showModal}
        success={formStatus.status}
      />
    </div>
  );
}

export default LoanForm;
