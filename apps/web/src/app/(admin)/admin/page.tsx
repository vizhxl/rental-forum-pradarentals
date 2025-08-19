export default function AdminDashboard() {
	return (
		<div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
			<h1 className="text-2xl font-bold">Admin Dashboard</h1>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
				<div className="card p-4">
					<h2 className="font-semibold">Flagged posts</h2>
					<div className="text-sm text-white/70">None</div>
				</div>
				<div className="card p-4">
					<h2 className="font-semibold">Users</h2>
					<div className="text-sm text-white/70">Manage roles</div>
				</div>
				<div className="card p-4">
					<h2 className="font-semibold">Analytics</h2>
					<div className="text-sm text-white/70">Clicks and conversions</div>
				</div>
			</div>
		</div>
	);
}

