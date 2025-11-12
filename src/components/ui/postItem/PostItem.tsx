"use client";

import Button from "@/components/form/Button/Button";
import CommentListSkeleton from "@/components/skeleton/CommentList";
import { usePosts } from "@/hooks/usePosts";
import React, { Suspense, lazy } from "react";
const CommentsList = lazy(() => import("../commentsList/CommentsList"));

export default function PostItem({
	post,
}: Readonly<{ post: { id: number; title: string; body: string } }>) {
	const { openPostId, toggleOpen, deletePost, approvedCounts } = usePosts();

	return (
		<div className="border border-gray-300 p-3 mb-2">
			<div className="flex justify-between">
				<div>
					<strong>{post.title}</strong>
					<div className="text-xs text-gray-500">{post.body}</div>
				</div>
				<div className="text-right">
					<div>Approved: {approvedCounts[post.id] || 0}</div>
					<div className="mt-2">
						<Button onClick={() => toggleOpen(post.id)} className="mr-2">
							{openPostId === post.id ? "Hide" : "Comments"}
						</Button>
						<Button onClick={() => deletePost(post.id)} danger>
							Delete
						</Button>
					</div>
				</div>
			</div>

			{openPostId === post.id && (
				<div className="mt-3">
					<Suspense fallback={<CommentListSkeleton />}>
						<CommentsList postId={post.id} />
					</Suspense>
				</div>
			)}
		</div>
	);
}
