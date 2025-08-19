-- Providers
insert into public.providers (id, name, logo_url, website) values
	(gen_random_uuid(), 'RentalGo', 'https://dummyimage.com/64x64/1e40af/ffffff&text=RG', 'https://rentalgo.example.com'),
	(gen_random_uuid(), 'AutoHub', 'https://dummyimage.com/64x64/16a34a/ffffff&text=AH', 'https://autohub.example.com'),
	(gen_random_uuid(), 'DrivePro', 'https://dummyimage.com/64x64/ca8a04/ffffff&text=DP', 'https://drivepro.example.com');

-- Cars (images from Unsplash demo; replace with your licensed sources)
insert into public.cars (id, make, model, year, car_type, seats, transmission, fuel, image_url) values
	(gen_random_uuid(), 'Porsche', '911 GT3 RS', 2023, 'Sports', 2, 'Automatic', 'Petrol', 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1600&auto=format&fit=crop'),
	(gen_random_uuid(), 'Toyota', 'Corolla', 2022, 'Sedan', 5, 'Automatic', 'Petrol', 'https://images.unsplash.com/photo-1549921296-3ecf9f2a0d70?q=80&w=1600&auto=format&fit=crop'),
	(gen_random_uuid(), 'Tesla', 'Model 3', 2024, 'Sedan', 5, 'Automatic', 'Electric', 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=1600&auto=format&fit=crop'),
	(gen_random_uuid(), 'Hyundai', 'Creta', 2023, 'SUV', 5, 'Automatic', 'Diesel', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop');

-- Grab ids for later joins (in SQL editor run step-by-step if needed)
-- For simplicity below, we create listings by selecting existing rows

insert into public.listings (id, car_id, city, pickup_date, dropoff_date, sponsored)
select gen_random_uuid(), c.id, v.city, current_date + v.offset_days, current_date + v.offset_days + 3, v.sponsored
from public.cars c
cross join (values ('Dubai', 1, true), ('Mumbai', 2, false), ('London', 3, false)) as v(city, offset_days, sponsored)
where c.make in ('Porsche','Toyota','Tesla','Hyundai');

-- Offers: join listings to providers with sample prices and ratings
insert into public.offers (id, listing_id, provider_id, price_cents, currency, deep_link, rating)
select gen_random_uuid(), l.id, p.id,
	(trunc(random()*20000 + 3000))::int, 'USD',
	'https://example.com/redirect?listing='||l.id||'&provider='||p.id,
	round((random()*2 + 3)::numeric, 1)
from public.listings l
cross join public.providers p
limit 30;

