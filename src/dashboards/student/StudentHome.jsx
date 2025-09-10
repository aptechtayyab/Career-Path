import { useAuth } from "../../context/AuthContext";

const StudentHome = () => {
  const { name, email, contact } = useAuth();

  return (
    <div>
      <h2>Welcome to Student Dashboard</h2>
      <p>Hello, {name} 👋</p>
      <p>Email: {email}</p>
      <p>Contact: {contact}</p>
    </div>
  );
};

export default StudentHome;
