import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
	const offerId = req.nextUrl.searchParams.get("offer_id");
	if (!offerId) {
		return NextResponse.json({ error: "offer_id required" }, { status: 400 });
	}
	const base = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8787";
	const url = `${base}/redirect?offer_id=${encodeURIComponent(offerId)}&source=web`;
	return NextResponse.redirect(url, { status: 302 });
}

