"use client";
import Link from "next/link";

export default function ListingDetail() {
	return (
		<div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
			<div className="grid gap-6 md:grid-cols-3">
				<div className="md:col-span-2 card p-4">
					<div className="h-60 w-full rounded-xl bg-white/10" />
					<h1 className="mt-4 text-2xl font-bold">Car Make Model</h1>
					<p className="text-white/70">Auto • 5 seats • Petrol • 2023</p>
				</div>
				<aside className="card p-4">
					<h2 className="text-lg font-semibold">Specs</h2>
					<ul className="mt-3 space-y-2 text-sm text-white/80">
						<li>Seats: 5</li>
						<li>Transmission: Automatic</li>
						<li>Fuel: Petrol</li>
					</ul>
				</aside>
			</div>
			<div className="card p-4">
				<h2 className="text-lg font-semibold">Provider prices</h2>
				<div className="mt-3 divide-y divide-white/10">
					{Array.from({ length: 3 }).map((_, i) => (
						<div key={i} className="flex items-center justify-between py-3">
							<div className="flex items-center gap-3">
								<div className="h-8 w-8 rounded bg-white/10" />
								<div>Provider {i + 1}</div>
							</div>
							<div className="flex items-center gap-4">
								<div className="text-lg font-bold">$4{i}</div>
								<Link href="/api/redirect?offer_id=demo" className="btn-primary">Book now</Link>
							</div>
						</div>
					))}
				</div>
			</div>
			<div className="grid gap-6 md:grid-cols-2">
				<section className="card p-4">
					<h3 className="text-lg font-semibold">Reviews</h3>
					<div className="mt-3 text-sm text-white/70">No reviews yet.</div>
				</section>
				<section className="card p-4">
					<h3 className="text-lg font-semibold">Discussion</h3>
					<div className="mt-3 text-sm text-white/70">Be the first to start a thread.</div>
				</section>
			</div>
		</div>
	);
}

