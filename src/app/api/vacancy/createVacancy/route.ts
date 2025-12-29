import { prisma } from "@/server/prisma";
import { NextRequest, NextResponse } from "next/server";

const employmentMap = ["FULL_TIME", "PART_TIME"] as const;
const jobTypeMap = ["REMOTE", "ON_SITE", "HYBRID"] as const;

export async function POST(req: NextRequest) {
  try {
    const {
      title,
      location,
      responsibilites,
      jobDescription,
      requiredSkills,
      employmentType,
      jobType,
      locale = "az", // default az
      createdDate,
    } = await req.json();

    if (!title || !location || !responsibilites || !requiredSkills) {
      return NextResponse.json({ message: "Missing fields" }, { status: 400 });
    }

    const vacancy = await prisma.vacancy.create({
      data: {
        translations: {
          create: [
            {
              locale,
              title,
              jobDescription,
              location,
            },
          ],
        },
        detail: {
          create: {
            employmentType: employmentMap[employmentType],
            jobType: jobTypeMap[jobType],
            translations: {
              create: [
                {
                  locale,
                  responsibilites,
                  requiredSkills,
                },
              ],
            },
          },
        },
      },
      include: {
        translations: true,
        detail: { include: { translations: true } },
      },
    });

    return NextResponse.json(vacancy, { status: 201 });
  } catch (err) {
    console.error("POST /api/vacancy error:", err);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
