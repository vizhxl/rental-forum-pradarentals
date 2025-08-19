export default function ForumPage() {
	return (
		<div className="mx-auto max-w-6xl px-4 py-8">
			<h1 className="text-2xl font-bold">Community Forum</h1>
			<div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
				{["General", "Deals", "Reviews"].map((c) => (
					<div key={c} className="card p-4">
						<h2 className="font-semibold">{c}</h2>
						<p className="text-sm text-white/70">Latest discussions in {c}.</p>
					</div>
				))}
			</div>
		</div>
	);
}

