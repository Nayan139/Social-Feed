import Link from "next/link";

export const metadata = {
	title: "Unauthorized",
};

export default function UnauthorizedPage() {
	return (
		<main className="min-h-screen flex items-center justify-center bg-slate-50">
			<div className="max-w-lg w-full p-8 bg-white rounded shadow">
				<h1 className="text-3xl font-bold text-red-600 mb-2">
					403 — Unauthorized
				</h1>
				<p className="text-sm text-slate-600 mb-4">
					You do not have access to view this page. Please sign in with an
					account that has the required permissions.
				</p>
				<div className="flex gap-2">
					<Link
						href="/"
						className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
						Go to home
					</Link>
				</div>
			</div>
		</main>
	);
}
