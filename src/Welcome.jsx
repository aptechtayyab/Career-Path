import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

const Welcome = () => {
  const [selected, setSelected] = useState("");
  const [username, setUsername] = useState("");
  const [useremail, setUseremail] = useState("");
  const [usercontact, setUsercontact] = useState("");

  const navigate = useNavigate();
  const { setCategory, setName, setEmail, setContact } = useAuth();

  const handleSubmit = () => {
    if (!username || !useremail || !usercontact) {
      alert("Please fill all fields (Name, Email, Contact)!");
      return;
    }
    if (selected) {
      setCategory(selected);
      setName(username);
      setEmail(useremail);
      setContact(usercontact);

      if (selected === "student") navigate("/student");
      else if (selected === "graduate") navigate("/graduate");
      else if (selected === "workprofessional") navigate("/workprofessional");
    } else {
      alert("Please select a category first!");
    }
  };

  return (
    <div>
      <h1>Welcome</h1>

      <input
        type="text"
        placeholder="Name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />

      <input
        type="email"
        placeholder="Email"
        value={useremail}
        onChange={(e) => setUseremail(e.target.value)}
      />
      <br />

      <input
        type="text"
        placeholder="Contact"
        value={usercontact}
        onChange={(e) => setUsercontact(e.target.value)}
      />
      <br />

      <div>
        <input
          type="radio"
          name="category"
          value="student"
          onChange={(e) => setSelected(e.target.value)}
        />
        <label>Student</label>

        <input
          type="radio"
          name="category"
          value="graduate"
          onChange={(e) => setSelected(e.target.value)}
        />
        <label>Graduate</label>

        <input
          type="radio"
          name="category"
          value="workprofessional"
          onChange={(e) => setSelected(e.target.value)}
        />
        <label>Working Professional</label>
      </div>

      <button onClick={handleSubmit}>Continue</button>
    </div>
  );
};

export default Welcome;
