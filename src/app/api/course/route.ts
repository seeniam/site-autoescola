import { NextRequest, NextResponse } from "next/server";
import { api } from "@/services/api";
import { CoursesDataTypes } from "@/@types/CoursesDataTypes.types";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");

  if (!code) {
    return NextResponse.json({ message: "Code is required" }, { status: 400 });
  }

  try {
    const { data } = await api.get("/courses");
    const courses = data.courses as CoursesDataTypes[];

    const course = courses.find((course) => course.code === code);

    if (!course) {
      return NextResponse.json(
        { message: "Course not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(course, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
