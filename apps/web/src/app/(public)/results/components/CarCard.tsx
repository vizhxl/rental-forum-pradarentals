import Link from "next/link";

export function CarCard() {
	return (
		<li className="card p-4">
			<div className="flex gap-4">
				<div className="h-24 w-36 rounded-lg bg-white/10" />
				<div className="flex-1">
					<div className="flex items-start justify-between">
						<div>
							<h3 className="font-semibold">Car Make Model</h3>
							<p className="text-xs text-white/60">Auto • 5 seats • Petrol</p>
						</div>
						<div className="text-right">
							<div className="text-sm text-white/70">from</div>
							<div className="text-xl font-bold">$48</div>
							<Link href="/listing/1" className="btn-primary inline-block mt-1">View</Link>
						</div>
					</div>
					<div className="mt-3 flex items-center justify-between text-sm text-white/70">
						<div>Provider A • Provider B • 4.6⭐</div>
						<Link href="/compare?ids=1,2" className="underline">Compare</Link>
					</div>
				</div>
			</div>
		</li>
	);
}

