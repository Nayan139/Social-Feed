import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
	title: "Page not found — 404",
	description: "The page you are looking for doesn't exist.",
};

export default function GlobalNotFound() {
	return (
		<html>
			<body>
				<div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
					<div className="max-w-lg w-full bg-white rounded-xl shadow-md p-8 text-center">
						<div className="text-6xl font-extrabold text-indigo-600 animate-bounce">
							404
						</div>
						<h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
						<p className="mt-2 text-sm text-gray-500">
							We couldn&apos;t find the page you&apos;re looking for. Try
							searching below or go back home.
						</p>

						<div className="mt-4 flex justify-center gap-4">
							<form method="get" action="." className="m-0">
								<button
									type="submit"
									className="text-indigo-600 hover:underline bg-transparent border-none p-0 cursor-pointer">
									Home
								</button>
							</form>
						</div>
					</div>
				</div>
			</body>
		</html>
	);
}
