from fastapi import FastAPI, HTTPException
from fastapi.responses import RedirectResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import os
from datetime import date, timedelta
from dotenv import load_dotenv
from supabase import create_client, Client

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SERVICE_ROLE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

supabase: Optional[Client] = None
if SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY:
	supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

app = FastAPI(title="Rental Forum API", version="0.1.0")

# CORS for local frontend
allowed_origins = [
	"http://localhost:3000",
	"http://127.0.0.1:3000",
	"http://localhost:3001",
	"http://127.0.0.1:3001",
	"http://localhost:3002",
	"http://127.0.0.1:3002",
]
app.add_middleware(
	CORSMiddleware,
	allow_origins=allowed_origins,
	allow_credentials=True,
	allow_methods=["*"],
	allow_headers=["*"],
)


class Offer(BaseModel):
	id: str
	listing_id: str
	provider_id: str
	price_cents: int
	currency: str
	deep_link: str
	provider_name: Optional[str] = None
	provider_logo_url: Optional[str] = None
	city: Optional[str] = None
	make: Optional[str] = None
	model: Optional[str] = None
	car_type: Optional[str] = None
	seats: Optional[int] = None
	transmission: Optional[str] = None
	fuel: Optional[str] = None
	image_url: Optional[str] = None
	rating: Optional[float] = None
	pickup_date: Optional[str] = None
	dropoff_date: Optional[str] = None
	is_hourly: Optional[bool] = None
	hourly_price_cents: Optional[int] = None


def get_demo_offers() -> List[Offer]:
	start = date.today()
	end = start + timedelta(days=60)
	pick = start.isoformat()
	drop = end.isoformat()
	return [
		Offer(
			id="demo-gt3rs-rentalgo",
			listing_id="lst-gt3rs",
			provider_id="prov-rentalgo",
			price_cents=89900,
			currency="USD",
			deep_link="https://example.com/book?car=gt3rs&provider=rentalgo",
			provider_name="RentalGo",
			provider_logo_url="https://dummyimage.com/64x64/1e40af/ffffff&text=RG",
			city="Dubai",
			make="Porsche",
			model="911 GT3 RS",
			car_type="Sports",
			seats=2,
			transmission="Automatic",
			fuel="Petrol",
			image_url="https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1200&h=800&fit=crop&auto=format",
			rating=4.8,
			pickup_date=pick,
			dropoff_date=drop,
		),
		Offer(
			id="demo-bmw3-autohub",
			listing_id="lst-bmw3",
			provider_id="prov-autohub",
			price_cents=21900,
			currency="USD",
			deep_link="https://example.com/book?car=bmw3&provider=autohub",
			provider_name="AutoHub",
			provider_logo_url="https://dummyimage.com/64x64/16a34a/ffffff&text=AH",
			city="London",
			make="BMW",
			model="3 Series",
			car_type="Sedan",
			seats=5,
			transmission="Automatic",
			fuel="Petrol",
			image_url="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&h=800&fit=crop&auto=format",
			rating=4.3,
			pickup_date=pick,
			dropoff_date=drop,
		),
		Offer(
			id="demo-creta-drivepro",
			listing_id="lst-creta",
			provider_id="prov-drivepro",
			price_cents=14900,
			currency="USD",
			deep_link="https://example.com/book?car=creta&provider=drivepro",
			provider_name="DrivePro",
			provider_logo_url="https://dummyimage.com/64x64/ca8a04/ffffff&text=DP",
			city="Mumbai",
			make="Hyundai",
			model="Creta",
			car_type="SUV",
			seats=5,
			transmission="Automatic",
			fuel="Diesel",
			image_url="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&h=800&fit=crop&auto=format",
			rating=4.1,
			pickup_date=pick,
			dropoff_date=drop,
		),
		# Manual sports (hourly available)
		Offer(
			id="demo-mx5-autohub",
			listing_id="lst-mx5",
			provider_id="prov-autohub",
			price_cents=18900,
			currency="USD",
			deep_link="https://example.com/book?car=mx5&provider=autohub",
			provider_name="AutoHub",
			provider_logo_url="https://dummyimage.com/64x64/16a34a/ffffff&text=AH",
			city="Tokyo",
			make="Mazda",
			model="MX-5",
			car_type="Sports",
			seats=2,
			transmission="Manual",
			fuel="Petrol",
			image_url="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&h=800&fit=crop&auto=format",
			rating=4.2,
			pickup_date=pick,
			dropoff_date=drop,
			is_hourly=True,
			hourly_price_cents=3500,
		),
		# Luxury Sedan
		Offer(
			id="demo-s-class-rentalgo",
			listing_id="lst-s-class",
			provider_id="prov-rentalgo",
			price_cents=32900,
			currency="USD",
			deep_link="https://example.com/book?car=s-class&provider=rentalgo",
			provider_name="RentalGo",
			provider_logo_url="https://dummyimage.com/64x64/1e40af/ffffff&text=RG",
			city="New York",
			make="Mercedes-Benz",
			model="S-Class",
			car_type="Sedan",
			seats=5,
			transmission="Automatic",
			fuel="Petrol",
			image_url="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200&h=800&fit=crop&auto=format",
			rating=4.6,
			pickup_date=pick,
			dropoff_date=drop,
		),
		# Electric Sports Car
		Offer(
			id="demo-taycan-autohub",
			listing_id="lst-taycan",
			provider_id="prov-autohub",
			price_cents=45900,
			currency="USD",
			deep_link="https://example.com/book?car=taycan&provider=autohub",
			provider_name="AutoHub",
			provider_logo_url="https://dummyimage.com/64x64/16a34a/ffffff&text=AH",
			city="Miami",
			make="Porsche",
			model="Taycan",
			car_type="Sports",
			seats=4,
			transmission="Automatic",
			fuel="Electric",
			image_url="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1200&h=800&fit=crop&auto=format",
			rating=4.5,
			pickup_date=pick,
			dropoff_date=drop,
			is_hourly=True,
			hourly_price_cents=7500,
		),
		# Luxury SUV
		Offer(
			id="demo-x5-autohub",
			listing_id="lst-x5",
			provider_id="prov-autohub",
			price_cents=17900,
			currency="USD",
			deep_link="https://example.com/book?car=x5&provider=autohub",
			provider_name="AutoHub",
			provider_logo_url="https://dummyimage.com/64x64/16a34a/ffffff&text=AH",
			city="Dubai",
			make="BMW",
			model="X5",
			car_type="SUV",
			seats=5,
			transmission="Automatic",
			fuel="Petrol",
			image_url="https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1200&h=800&fit=crop&auto=format",
			rating=3.9,
			pickup_date=pick,
			dropoff_date=drop,
		),
		# Sedan replacement for Civic
		Offer(
			id="demo-a4-rentalgo",
			listing_id="lst-a4",
			provider_id="prov-rentalgo",
			price_cents=12900,
			currency="USD",
			deep_link="https://example.com/book?car=a4&provider=rentalgo",
			provider_name="RentalGo",
			provider_logo_url="https://dummyimage.com/64x64/1e40af/ffffff&text=RG",
			city="Dubai",
			make="Audi",
			model="A4",
			car_type="Sedan",
			seats=5,
			transmission="Automatic",
			fuel="Petrol",
			image_url="https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1200&h=800&fit=crop&auto=format",
			rating=4.0,
			pickup_date=pick,
			dropoff_date=drop,
		),
	]


@app.get("/health")
async def health():
	return {"ok": True}


@app.get("/redirect")
async def redirect(offer_id: str, source: str = "web", user_id: Optional[str] = None):
	if supabase is None:
		# Fallback: pretend redirect worked
		return RedirectResponse(url="https://example.com", status_code=302)

	res = supabase.table("offers").select("deep_link, provider_id").eq("id", offer_id).limit(1).execute()
	if not res.data:
		raise HTTPException(status_code=404, detail="Offer not found")
	offer = res.data[0]

	event = {
		"offer_id": offer_id,
		"provider_id": offer["provider_id"],
		"source": source,
	}
	if user_id:
		event["user_id"] = user_id
	supabase.table("redirect_events").insert(event).execute()

	deep_link = offer["deep_link"]
	return RedirectResponse(url=deep_link, status_code=302)


def _apply_filters(rows: List[Offer], city: Optional[str], min_price: Optional[int], max_price: Optional[int], car_type: Optional[str], seats: Optional[int], transmission: Optional[str], fuel: Optional[str], provider: Optional[str], min_rating: Optional[float], pickup_date: Optional[str], dropoff_date: Optional[str], rental_mode: Optional[str]):
	filtered: List[Offer] = []
	for o in rows:
		if city and (o.city or "").lower().find(city.lower()) == -1:
			continue
		if min_price is not None and o.price_cents < min_price:
			continue
		if max_price is not None and o.price_cents > max_price:
			continue
		if car_type and o.car_type != car_type:
			continue
		if seats is not None and o.seats != seats:
			continue
		if transmission and o.transmission != transmission:
			continue
		if fuel and o.fuel != fuel:
			continue
		if provider and (o.provider_name or "").lower().find(provider.lower()) == -1:
			continue
		if min_rating is not None and (o.rating or 0) < min_rating:
			continue
		if rental_mode == "hourly" and not o.is_hourly:
			continue
		if rental_mode == "daily" and o.is_hourly:
			continue
		if pickup_date and dropoff_date and o.pickup_date and o.dropoff_date:
			# overlap check
			if not (o.pickup_date <= dropoff_date and o.dropoff_date >= pickup_date):
				continue
		filtered.append(o)
	return filtered


@app.get("/offers")
async def list_offers(
	city: Optional[str] = None,
	min_price: Optional[int] = None,
	max_price: Optional[int] = None,
	car_type: Optional[str] = None,
	seats: Optional[int] = None,
	transmission: Optional[str] = None,
	fuel: Optional[str] = None,
	provider: Optional[str] = None,
	min_rating: Optional[float] = None,
	pickup_date: Optional[str] = None,
	dropoff_date: Optional[str] = None,
	rental_mode: Optional[str] = None,
	limit: int = 50
):
	# If Supabase configured, try DB first (hourly mode ignored in DB path)
	if supabase is not None:
		try:
			q = supabase.table("offers_with_listings").select("*")
			if city:
				q = q.ilike("city", f"%{city}%")
			if min_price is not None:
				q = q.gte("price_cents", min_price)
			if max_price is not None:
				q = q.lte("price_cents", max_price)
			if car_type:
				q = q.eq("car_type", car_type)
			if seats is not None:
				q = q.eq("seats", seats)
			if transmission:
				q = q.eq("transmission", transmission)
			if fuel:
				q = q.eq("fuel", fuel)
			if provider:
				q = q.ilike("provider_name", f"%{provider}%")
			if min_rating is not None:
				q = q.gte("rating", min_rating)
			if pickup_date and dropoff_date:
				q = q.lte("pickup_date", dropoff_date).gte("dropoff_date", pickup_date)
			res = q.limit(limit).execute()
			if res.data:
				return {"offers": res.data}
		except Exception:
			pass
	# Fallback to demo data (filtered)
	demo = get_demo_offers()
	demo_filtered = _apply_filters(demo, city, min_price, max_price, car_type, seats, transmission, fuel, provider, min_rating, pickup_date, dropoff_date, rental_mode)
	return {"offers": [o.model_dump() for o in demo_filtered[:limit]]}
