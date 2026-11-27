import { useState, createContext, useContext } from "react";
import {
  Routes,
  Route,
  Link,
  Outlet,
  useNavigate,
  useParams,
} from "react-router-dom";

// Context
const UserContext = createContext();

function App() {
  const [user] = useState("Admin");

  return (
    <UserContext.Provider value={user}>
      <div className="app">
        <h1>School Management System</h1>

        <nav>
          <Link to="/">Home</Link> 
          <Link to="/students">Students</Link>
          <Link to="/staff">Staff</Link>
          <Link to="/classes">Classes</Link> 
          <Link to="/finance">Finance</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/students" element={<Student />}>
            <Route index element={<AllStudent />} />
            <Route path="all" element={<AllStudent />} />
            <Route path="add" element={<AddStudent />} />
            <Route path=":id" element={<StudentDetails />} />
          </Route>

          <Route path="/staff" element={<Staff />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/finance" element={<Finance />} />
        </Routes>
      </div>
    </UserContext.Provider>
  );
}

function Home() {
  const user = useContext(UserContext);

  return <h2>Welcome, {user}!</h2>;
}

function Student() {
  return (
    <div>
      <h2>Students Page</h2>
      <Link to="/students/all">All Students</Link>{" | "}
      <Link to="/students/add">Add Student</Link>
      <Outlet />
    </div>
  );
}

function AllStudent() {
  const [name, setName] = useState("");

  return (
    <div>
      <h3>All Students</h3>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter student name"
      />

      <p>Student Name: {name}</p>
    </div>
  );
}

function AddStudent() {
  const navigate = useNavigate();

  function handleSubmit() {
    alert("Student added successfully!");
    navigate("/students");
  }

  return (
    <div>
      <h3>Add Student</h3>
      <button onClick={handleSubmit}>Add Student</button>
    </div>
  );
}

function StudentDetails() {
  const { id } = useParams();

  return <h3>Student ID: {id}</h3>;
}

function Staff() {
  return <h2>Staff Page</h2>;
}

function Classes() {
  return <h2>Classes Page</h2>;
}

function Finance() {
  return <h2>Finance Page</h2>;
}

export default App;