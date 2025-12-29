import { prisma } from "@/server/prisma";
import bcrypt from "bcryptjs";

async function main() {
  // Users
  await prisma.user.deleteMany({});
  await prisma.user.create({
    data: {
      username: "Alice",
      password: bcrypt.hashSync("123", 10),
    },
  });

  // Vacancies
  const employmentMap = ["FULL_TIME", "PART_TIME"] as const;
  const jobTypeMap = ["REMOTE", "ON_SITE", "HYBRID"] as const;

  await prisma.vacancy.create({
    data: {
      translations: {
        create: [
          {
            locale: "az",
            title: "Frontend Developer",
            jobDescription:
              "Veb tətbiqlərin və istifadəçi interfeyslərinin hazırlanması və optimizasiyası",
            location: "Baku",
          },
          {
            locale: "ru",
            title: "Фронтенд разработчик",
            jobDescription:
              "Разработка и оптимизация веб-приложений и пользовательских интерфейсов",
            location: "Баку",
          },
          {
            locale: "en",
            title: "Frontend Developer",
            jobDescription:
              "Development and optimization of web applications and user interfaces",
            location: "Baku",
          },
        ],
      },
      detail: {
        create: {
          employmentType: employmentMap[0],
          jobType: jobTypeMap[0],
          translations: {
            create: [
              {
                locale: "az",
                responsibilites: "Build UI components",
                requiredSkills: "React, TypeScript",
              },
              {
                locale: "ru",
                responsibilites: "Создание UI компонентов",
                requiredSkills: "React, TypeScript",
              },
              {
                locale: "en",
                responsibilites: "Build UI components",
                requiredSkills: "React, TypeScript",
              },
            ],
          },
        },
      },
    },
    include: {
      detail: { include: { translations: true } },
      translations: true,
    },
  });

  console.log("Seed completed!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
