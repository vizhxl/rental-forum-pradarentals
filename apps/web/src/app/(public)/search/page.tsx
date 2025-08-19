"use client";
import { useState } from "react";
import Link from "next/link";

export default function SearchPage() {
	const [city, setCity] = useState("");
	const [pickup, setPickup] = useState("");
	const [dropoff, setDropoff] = useState("");
	return (
		<div className="mx-auto max-w-3xl px-4 py-12">
			<h1 className="text-3xl font-bold">Search rentals</h1>
			<div className="card mt-6 p-6">
				<div className="grid gap-3 md:grid-cols-3">
					<input className="rounded-md bg-white/10 px-3 py-2" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
					<input className="rounded-md bg-white/10 px-3 py-2" type="date" value={pickup} onChange={(e) => setPickup(e.target.value)} />
					<input className="rounded-md bg-white/10 px-3 py-2" type="date" value={dropoff} onChange={(e) => setDropoff(e.target.value)} />
				</div>
				<div className="mt-4">
					<Link className="btn-primary" href={{ pathname: "/results", query: { city, pickup, dropoff } }}>Search</Link>
				</div>
			</div>
		</div>
	);
}

