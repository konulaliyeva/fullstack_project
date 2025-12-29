import { prisma } from "@/server/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const lang = req.nextUrl.searchParams.get("lang") || "az";

    const vacancies = await prisma.vacancy.findMany({
      include: {
        translations: {
          where: { locale: lang },
          select: {
            title: true,
            jobDescription: true,
            location: true,
            createdAt: true,
          },
        },
        detail: {
          include: {
            translations: {
              where: { locale: lang },
              select: {
                responsibilites: true,
                requiredSkills: true,
                createdAt: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const formatted = vacancies.map((v) => ({
      id: v.id,
      title: v.translations[0]?.title,
      jobDescription: v.translations[0]?.jobDescription,
      location: v.translations[0]?.location,
      createdAt: v.translations[0]?.createdAt, // optional
      employmentType: v.detail?.employmentType,
      jobType: v.detail?.jobType,
      responsibilites: v.detail?.translations[0]?.responsibilites,
      requiredSkills: v.detail?.translations[0]?.requiredSkills,
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("GET /api/vacancy error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
