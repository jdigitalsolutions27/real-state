import { NextResponse } from "next/server";

type InquiryRecord = {
  reference: string;
  name: string;
  email: string;
  phone: string;
  requirement: string;
  budget: string;
  locationPreference: string;
  timeline: string;
  notes?: string;
  createdAt: string;
};

const inquiries: InquiryRecord[] = [];

export async function GET() {
  return NextResponse.json({ count: inquiries.length, data: inquiries.slice(-20).reverse() });
}

export async function POST(request: Request) {
  const body = (await request.json()) as InquiryRecord;

  if (!body.reference || !body.name || !body.email) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  inquiries.push(body);
  return NextResponse.json({ ok: true, inquiry: body }, { status: 201 });
}

