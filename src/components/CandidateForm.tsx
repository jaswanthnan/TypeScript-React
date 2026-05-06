import { useRef, useState } from "react";
import {
    candidateStatuses,
    type CandidateStatus,
    type CreateCandidateRequest,
} from "../types/candidate";

type CandidateFormProps = {
    onAdd: (candidate: CreateCandidateRequest) => void;
};

export default function CandidateForm({ onAdd }: CandidateFormProps) {
    const nameRef = useRef<HTMLInputElement | null>(null);

    const [form, setForm] = useState<CreateCandidateRequest>({
        name: "",
        email: "",
        skills: [],
        experience: 0,
        status: "Applied",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]:
                name === "experience"
                    ? Number(value)
                    : name === "skills"
                        ? value.split(",").map((skill) => skill.trim())
                        : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onAdd(form);
        nameRef.current?.focus();
    };

    return (
        <form onSubmit={handleSubmit} className="form">
            <input
                ref={nameRef}
                name="name"
                placeholder="Candidate Name"
                onChange={handleChange}
            />

            <input name="email" placeholder="Email" onChange={handleChange} />

            <input
                name="skills"
                placeholder="React, Node, MongoDB"
                onChange={handleChange}
            />

            <input
                name="experience"
                type="number"
                placeholder="Experience"
                onChange={handleChange}
            />

            <select
                name="status"
                value={form.status}
                onChange={(e) =>
                    setForm((prev) => ({
                        ...prev,
                        status: e.target.value as CandidateStatus,
                    }))
                }
            >
                {candidateStatuses.map((status) => (
                    <option key={status}>{status}</option>
                ))}
            </select>

            <button type="submit">Add Candidate</button>
        </form>
    );
}