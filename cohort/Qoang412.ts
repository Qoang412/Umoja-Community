interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Koang Duay Gatluak",
    location: "Kenya",
    goals: [
        "Become a professional full-stack software engineer",
        "Develop modern web applications",
        "Master TypeScript, JavaScript, and Python",
        "Build innovative solutions for my community"
    ],
    githubUrl: "https://github.com/Qoang412"
};

function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
