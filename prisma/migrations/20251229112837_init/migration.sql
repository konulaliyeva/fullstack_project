-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_VacancyDetailTranslation" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "vacancyDetailId" INTEGER NOT NULL,
    "locale" TEXT NOT NULL,
    "responsibilites" TEXT NOT NULL,
    "requiredSkills" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "VacancyDetailTranslation_vacancyDetailId_fkey" FOREIGN KEY ("vacancyDetailId") REFERENCES "VacancyDetail" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_VacancyDetailTranslation" ("id", "locale", "requiredSkills", "responsibilites", "vacancyDetailId") SELECT "id", "locale", "requiredSkills", "responsibilites", "vacancyDetailId" FROM "VacancyDetailTranslation";
DROP TABLE "VacancyDetailTranslation";
ALTER TABLE "new_VacancyDetailTranslation" RENAME TO "VacancyDetailTranslation";
CREATE TABLE "new_VacancyTranslation" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "vacancyId" INTEGER NOT NULL,
    "locale" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "jobDescription" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "VacancyTranslation_vacancyId_fkey" FOREIGN KEY ("vacancyId") REFERENCES "Vacancy" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_VacancyTranslation" ("id", "jobDescription", "locale", "location", "title", "vacancyId") SELECT "id", "jobDescription", "locale", "location", "title", "vacancyId" FROM "VacancyTranslation";
DROP TABLE "VacancyTranslation";
ALTER TABLE "new_VacancyTranslation" RENAME TO "VacancyTranslation";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
