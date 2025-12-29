import { prisma } from "@/server/prisma";
import { NextRequest, NextResponse } from "next/server";

type Params = {
  params: { id: string };
};

export async function GET(req: NextRequest, { params }: Params) {
  try {
    const vacancyId = Number(params.id);
    if (isNaN(vacancyId))
      return NextResponse.json(
        { message: "Invalid vacancy id" },
        { status: 400 }
      );

    const lang = req.nextUrl.searchParams.get("lang") || "az";
    const vacancy = await prisma.vacancy.findUnique({
      where: { id: vacancyId },
      include: {
        translations: {
          where: { locale: lang },
          select: {
            title: true,
            jobDescription: true,
            location: true,
            createdAt: true,
          }, // <- createdAt əlavə edildi
        },
        detail: {
          include: {
            translations: {
              where: { locale: lang },
              select: {
                responsibilites: true,
                requiredSkills: true,
                createdAt: true,
              }, // <- createdAt əlavə edildi
            },
          },
        },
      },
    });

    if (!vacancy)
      return NextResponse.json(
        { message: "Vacancy not found" },
        { status: 404 }
      );

    const formatted = {
      id: vacancy.id,
      title: vacancy.translations[0]?.title,
      jobDescription: vacancy.translations[0]?.jobDescription,
      location: vacancy.translations[0]?.location,
      translationCreatedAt: vacancy.translations[0]?.createdAt,
      employmentType: vacancy.detail?.employmentType,
      jobType: vacancy.detail?.jobType,
      responsibilites: vacancy.detail?.translations[0]?.responsibilites,
      requiredSkills: vacancy.detail?.translations[0]?.requiredSkills,
      createdAt: vacancy.detail?.translations[0]?.createdAt,
    };

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("GET /api/vacancy/[id] error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
