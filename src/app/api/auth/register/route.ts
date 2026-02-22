import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createUserWithPassword } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(6),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Невалідні дані." }, { status: 400 });
  }

  const exists = await prisma.user.findUnique({ where: { email: parsed.data.email } });
  if (exists) {
    return NextResponse.json({ message: "Користувач уже існує." }, { status: 409 });
  }

  await createUserWithPassword(parsed.data);
  return NextResponse.json({ ok: true }, { status: 201 });
}
