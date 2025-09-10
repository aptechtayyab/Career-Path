import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [category, setCategory] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");

  // load from localStorage
  useEffect(() => {
    const savedCategory = localStorage.getItem("category");
    const savedName = localStorage.getItem("name");
    const savedEmail = localStorage.getItem("email");
    const savedContact = localStorage.getItem("contact");

    if (savedCategory) setCategory(savedCategory);
    if (savedName) setName(savedName);
    if (savedEmail) setEmail(savedEmail);
    if (savedContact) setContact(savedContact);
  }, []);

  // save to localStorage
  useEffect(() => {
    if (category) localStorage.setItem("category", category);
    if (name) localStorage.setItem("name", name);
    if (email) localStorage.setItem("email", email);
    if (contact) localStorage.setItem("contact", contact);
  }, [category, name, email, contact]);

  return (
    <AuthContext.Provider
      value={{ category, setCategory, name, setName, email, setEmail, contact, setContact }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
