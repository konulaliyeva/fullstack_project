/*
  Warnings:

  - You are about to drop the column `jobDescription` on the `Vacancy` table. All the data in the column will be lost.
  - You are about to drop the column `location` on the `Vacancy` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Vacancy` table. All the data in the column will be lost.
  - You are about to drop the column `requiredSkills` on the `VacancyDetail` table. All the data in the column will be lost.
  - You are about to drop the column `responsibilites` on the `VacancyDetail` table. All the data in the column will be lost.

*/
-- CreateTable
CREATE TABLE "VacancyTranslation" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "vacancyId" INTEGER NOT NULL,
    "locale" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "jobDescription" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    CONSTRAINT "VacancyTranslation_vacancyId_fkey" FOREIGN KEY ("vacancyId") REFERENCES "Vacancy" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "VacancyDetailTranslation" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "vacancyDetailId" INTEGER NOT NULL,
    "locale" TEXT NOT NULL,
    "responsibilites" TEXT NOT NULL,
    "requiredSkills" TEXT NOT NULL,
    CONSTRAINT "VacancyDetailTranslation_vacancyDetailId_fkey" FOREIGN KEY ("vacancyDetailId") REFERENCES "VacancyDetail" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Vacancy" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Vacancy" ("createdAt", "id") SELECT "createdAt", "id" FROM "Vacancy";
DROP TABLE "Vacancy";
ALTER TABLE "new_Vacancy" RENAME TO "Vacancy";
CREATE TABLE "new_VacancyDetail" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "employmentType" TEXT NOT NULL,
    "jobType" TEXT NOT NULL,
    "vacancyId" INTEGER NOT NULL,
    CONSTRAINT "VacancyDetail_vacancyId_fkey" FOREIGN KEY ("vacancyId") REFERENCES "Vacancy" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_VacancyDetail" ("employmentType", "id", "jobType", "vacancyId") SELECT "employmentType", "id", "jobType", "vacancyId" FROM "VacancyDetail";
DROP TABLE "VacancyDetail";
ALTER TABLE "new_VacancyDetail" RENAME TO "VacancyDetail";
CREATE UNIQUE INDEX "VacancyDetail_vacancyId_key" ON "VacancyDetail"("vacancyId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
