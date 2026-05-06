import { useState } from "react";
import "./App.css";

type CandidateStatus = "Applied" | "Interview" | "Selected" | "Rejected";

type Candidate = {
  id: number;
  name: string;
  email: string;
  role: string;
  experience: number;
  status: CandidateStatus;
};

const statusOptions = [
  "Applied",
  "Interview",
  "Selected",
  "Rejected",
] as const;

export default function App() {
  const [candidates, setCandidates] = useState<Candidate[]>([
    {
      id: 1,
      name: "Jaswanth",
      email: "jaswanth@gmail.com",
      role: "React Developer",
      experience: 2,
      status: "Applied",
    },
    {
      id: 2,
      name: "Rahul",
      email: "rahul@gmail.com",
      role: "Backend Developer",
      experience: 3,
      status: "Interview",
    },
  ]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    experience: "",
    status: "Applied" as CandidateStatus,
  });

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newCandidate: Candidate = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      role: form.role,
      experience: Number(form.experience),
      status: form.status,
    };

    setCandidates((prev) => [...prev, newCandidate]);

    setForm({
      name: "",
      email: "",
      role: "",
      experience: "",
      status: "Applied",
    });
  };

  const handleDelete = () => {
    if (selectedId === null) {
      alert("Please select a candidate first");
      return;
    }

    setCandidates((prev) =>
      prev.filter((candidate) => candidate.id !== selectedId)
    );

    setSelectedId(null);
  };

  return (
    <div className="app">
      <h1>Week 1 TypeScript Candidate App</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Candidate Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="role"
          placeholder="Role"
          value={form.role}
          onChange={handleChange}
          required
        />

        <input
          name="experience"
          type="number"
          placeholder="Experience"
          value={form.experience}
          onChange={handleChange}
          required
        />

        <select name="status" value={form.status} onChange={handleChange}>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <button type="submit">Add Candidate</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Experience</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {candidates.map((candidate) => (
            <tr
              key={candidate.id}
              onClick={() => setSelectedId(candidate.id)}
              className={selectedId === candidate.id ? "selected" : ""}
            >
              <td>{candidate.name}</td>
              <td>{candidate.email}</td>
              <td>{candidate.role}</td>
              <td>{candidate.experience}</td>
              <td>{candidate.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="actions">
        <button onClick={() => alert("Saved")}>Save</button>
        <button className="delete" onClick={handleDelete}>
          Delete Selected
        </button>
      </div>
    </div>
  );
}