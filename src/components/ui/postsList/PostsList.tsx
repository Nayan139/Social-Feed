"use client";

import React, { useEffect, useRef, Suspense, lazy } from "react";
import Input from "../../form/Input/Input";
import PostItemSkeleton from "@/components/skeleton/PostItem";
import { usePosts } from "@/hooks/usePosts";
import { deleteCookie } from "@/utils/cookie";
import { Button } from "antd";
import { useRouter } from "next/navigation";
const PostItem = lazy(() => import("../postItem/PostItem"));

export default function PostsList() {
	const router = useRouter();

	const {
		posts,
		loading,
		hasMore,
		fetchNext,
		setSearch,
		sort,
		setSort,
		moderatorMode,
		setModeratorMode,
	} = usePosts();
	const sentinelRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!sentinelRef.current) return;
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting && hasMore && !loading) fetchNext();
				}
			},
			{ root: null, rootMargin: "200px" }
		);
		io.observe(sentinelRef.current);
		return () => io.disconnect();
	}, [hasMore, loading, fetchNext]);

	const handleLogout = () => {
		deleteCookie("isAuthenticated");
		router.push("/");
	};

	return (
		<div className="p-4">
			<div className="flex flex-col md:flex-row md:items-center gap-2 mb-3">
				<div className="flex-1 w-full">
					<Input
						placeholder="Search posts by title..."
						onChange={(e) => setSearch((e.target as HTMLInputElement).value)}
						className="w-full"
					/>
				</div>
				<div className="w-full md:w-auto">
					<select
						className="w-full md:w-auto p-2 border rounded"
						value={sort}
						onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
							setSort(
								e.target.value as "latest" | "most_commented" | "alphabetical"
							)
						}>
						<option value="latest">Latest</option>
						<option value="most_commented">Most commented</option>
						<option value="alphabetical">Alphabetical</option>
					</select>
				</div>
				<label className="flex items-center gap-1.5 mt-2 md:mt-0 w-full md:w-auto">
					<input
						type="checkbox"
						checked={moderatorMode}
						onChange={(e) => setModeratorMode(e.target.checked)}
					/>
					<span>Moderator</span>
				</label>
				<div className="mt-2 md:mt-0 w-full md:w-auto">
					<Button
						onClick={handleLogout}
						type="primary"
						danger
						className="w-full md:w-auto">
						Logout
					</Button>
				</div>
			</div>

			<div className="space-y-4">
				{posts.map((p) => (
					<Suspense key={p.id} fallback={<PostItemSkeleton />}>
						<PostItem post={p} />
					</Suspense>
				))}
			</div>

			<div ref={sentinelRef} className="h-5" />

			{loading && posts.length === 0 && (
				<div className="space-y-2">
					{[1, 2, 3, 4].map((i) => (
						<div
							key={i}
							className="border border-gray-300 p-3 mb-2 animate-pulse">
							<div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
							<div className="h-3 bg-gray-200 rounded w-full mb-1" />
							<div className="h-3 bg-gray-200 rounded w-5/6" />
						</div>
					))}
				</div>
			)}

			{loading && posts.length > 0 && (
				<div className="text-sm text-gray-600 mt-2">Loading more posts...</div>
			)}
			{!hasMore && <div className="text-gray-500 mt-3">No more posts</div>}
		</div>
	);
}
