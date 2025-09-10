import { useAuth } from "../../context/AuthContext";

const ProfessionalHome = () => {
  const { name, email, contact } = useAuth();

  return (
    <div>
      <h2>Welcome to Working Professional Dashboard</h2>
      <p>Hello, {name} 👋</p>
      <p>Email: {email}</p>
      <p>Contact: {contact}</p>
    </div>
  );
};

export default ProfessionalHome;
