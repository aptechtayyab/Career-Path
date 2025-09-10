import { useAuth } from "../../context/AuthContext";

const GraduateHome = () => {
  const { name, email, contact } = useAuth();

  return (
    <div>
      <h2>Welcome to Graduate Dashboard</h2>
      <p>Hello, {name} 👋</p>
      <p>Email: {email}</p>
      <p>Contact: {contact}</p>
    </div>
  );
};

export default GraduateHome;
