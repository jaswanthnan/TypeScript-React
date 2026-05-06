import type { Candidate, CreateCandidateRequest } from "../types/candidate";

const API_URL = "http://localhost:5000/api/candidates";

export async function getCandidates(): Promise<Candidate[]> {
    const res = await fetch(API_URL);

    if (!res.ok) {
        throw new Error("Failed to fetch candidates");
    }

    return res.json();
}

export async function createCandidate(
    data: CreateCandidateRequest
): Promise<Candidate> {
    const res = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error("Failed to create candidate");
    }

    return res.json();
}