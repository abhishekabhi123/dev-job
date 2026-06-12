import { prisma } from "../app/lib/prisma";

async function main() {
  await prisma.job.deleteMany();

  await prisma.job.createMany({
    data: [
      {
        title: "Frontend Engineer",
        company: "Google",
        location: "Bangalore",
        employmentType: "FULL_TIME",
        experienceLevel: "MID",
        salaryMin: 1500000,
        salaryMax: 2000000,
        skills: "React,TypeScript,Next.js",
        description: "React Developer",
        featured: true,
        remote: false,
      },
      {
        title: "Next.js Developer",
        company: "Vercel",
        location: "Remote",
        employmentType: "FULL_TIME",
        experienceLevel: "SENIOR",
        salaryMin: 2000000,
        salaryMax: 2500000,
        skills: "Next.js,React,Node.js",
        description: "Fullstack Developer",
        featured: true,
        remote: true,
      },
      {
        title: "Backend Engineer",
        company: "Spotify",
        location: "Remote",
        employmentType: "FULL_TIME",
        experienceLevel: "MID",
        salaryMin: 1200000,
        salaryMax: 1800000,
        skills: "Node.js,PostgreSQL,Prisma",
        description: "Node.js Developer",
        featured: false,
        remote: true,
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
