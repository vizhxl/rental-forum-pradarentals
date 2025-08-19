import { NextRequest, NextResponse } from "next/server";

type Offer = {
	id: string;
	listing_id: string;
	provider_id: string;
	price_cents: number;
	currency: string;
	deep_link: string;
	provider_name?: string;
	provider_logo_url?: string;
	city?: string;
	make?: string;
	model?: string;
	car_type?: string;
	seats?: number;
	transmission?: string;
	fuel?: string;
	image_url?: string;
	rating?: number;
};

const DEMO_OFFERS: Offer[] = [
	{
		id: "demo-gt3rs-rentalgo",
		listing_id: "lst-gt3rs",
		provider_id: "prov-rentalgo",
		price_cents: 89900,
		currency: "USD",
		deep_link: "https://example.com/book?car=gt3rs&provider=rentalgo",
		provider_name: "RentalGo",
		provider_logo_url: "https://dummyimage.com/64x64/1e40af/ffffff&text=RG",
		city: "Dubai",
		make: "Porsche",
		model: "911 GT3 RS",
		car_type: "Sports",
		seats: 2,
		transmission: "Automatic",
		fuel: "Petrol",
		image_url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1600&auto=format&fit=crop",
		rating: 4.9
	},
	{
		id: "demo-model3-autohub",
		listing_id: "lst-model3",
		provider_id: "prov-autohub",
		price_cents: 19900,
		currency: "USD",
		deep_link: "https://example.com/book?car=model3&provider=autohub",
		provider_name: "AutoHub",
		provider_logo_url: "https://dummyimage.com/64x64/16a34a/ffffff&text=AH",
		city: "London",
		make: "Tesla",
		model: "Model 3",
		car_type: "Sedan",
		seats: 5,
		transmission: "Automatic",
		fuel: "Electric",
		image_url: "https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=1600&auto=format&fit=crop",
		rating: 4.7
	},
	{
		id: "demo-creta-drivepro",
		listing_id: "lst-creta",
		provider_id: "prov-drivepro",
		price_cents: 14900,
		currency: "USD",
		deep_link: "https://example.com/book?car=creta&provider=drivepro",
		provider_name: "DrivePro",
		provider_logo_url: "https://dummyimage.com/64x64/ca8a04/ffffff&text=DP",
		city: "Mumbai",
		make: "Hyundai",
		model: "Creta",
		car_type: "SUV",
		seats: 5,
		transmission: "Automatic",
		fuel: "Diesel",
		image_url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
		rating: 4.5
	},
	{
		id: "demo-corolla-rentalgo",
		listing_id: "lst-corolla",
		provider_id: "prov-rentalgo",
		price_cents: 9900,
		currency: "USD",
		deep_link: "https://example.com/book?car=corolla&provider=rentalgo",
		provider_name: "RentalGo",
		provider_logo_url: "https://dummyimage.com/64x64/1e40af/ffffff&text=RG",
		city: "Dubai",
		make: "Toyota",
		model: "Corolla",
		car_type: "Sedan",
		seats: 5,
		transmission: "Automatic",
		fuel: "Petrol",
		image_url: "https://images.unsplash.com/photo-1549921296-3ecf9f2a0d70?q=80&w=1600&auto=format&fit=crop",
		rating: 4.2
	}
];

function filterOffers(rows: Offer[], q: URLSearchParams) {
	const city = q.get("city")?.toLowerCase();
	const min_price = q.get("min_price") ? Number(q.get("min_price")) : undefined;
	const max_price = q.get("max_price") ? Number(q.get("max_price")) : undefined;
	const car_type = q.get("car_type") || undefined;
	const seats = q.get("seats") ? Number(q.get("seats")) : undefined;
	const transmission = q.get("transmission") || undefined;
	const fuel = q.get("fuel") || undefined;
	const provider = q.get("provider")?.toLowerCase();
	const min_rating = q.get("min_rating") ? Number(q.get("min_rating")) : undefined;

	return rows.filter((o) => {
		if (city && !(o.city || "").toLowerCase().includes(city)) return false;
		if (min_price !== undefined && o.price_cents < min_price) return false;
		if (max_price !== undefined && o.price_cents > max_price) return false;
		if (car_type && o.car_type !== car_type) return false;
		if (seats !== undefined && o.seats !== seats) return false;
		if (transmission && o.transmission !== transmission) return false;
		if (fuel && o.fuel !== fuel) return false;
		if (provider && !(o.provider_name || "").toLowerCase().includes(provider)) return false;
		if (min_rating !== undefined && (o.rating || 0) < min_rating) return false;
		return true;
	});
}

export async function GET(req: NextRequest) {
	const q = req.nextUrl.searchParams;
	const base = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8787";
	const upstream = new URL("/offers", base);
	q.forEach((v, k) => upstream.searchParams.set(k, v));
	try {
		const r = await fetch(upstream.toString(), { cache: "no-store" });
		if (!r.ok) throw new Error("upstream failed");
		const data = await r.json();
		if (Array.isArray(data?.offers) && data.offers.length > 0) {
			return NextResponse.json(data);
		}
	} catch {}
	// Fallback demo filtering
	const items = filterOffers(DEMO_OFFERS, q);
	return NextResponse.json({ offers: items });
}
