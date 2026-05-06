export const candidateStatuses = [
    "Applied",
    "Interview",
    "Selected",
    "Rejected",
] as const;

export type CandidateStatus = (typeof candidateStatuses)[number];

export type Candidate = {
    _id: string;
    name: string;
    email: string;
    skills: string[];
    experience: number;
    status: CandidateStatus;
};

export type CreateCandidateRequest = {
    name: string;
    email: string;
    skills: string[];
    experience: number;
    status: CandidateStatus;
};