"use client";
import "@ant-design/v5-patch-for-react-19";
import React from "react";
import Button from "@/components/form/Button/Button";
import AddCommentForm from "../commentForm/AddCommentForm";
import CommentsSkeleton from "@/components/skeleton/Comments";
import { usePosts } from "@/hooks/usePosts";

export default function CommentsList({ postId }: Readonly<{ postId: number }>) {
	const {
		commentsMap,
		commentsLoading,
		approveComment,
		rejectComment,
		deleteComment,
		retryComment,
		moderatorMode,
		addComment,
	} = usePosts();

	const visible = (commentsMap[postId] || []).filter(
		(c) => c.state !== "rejected"
	);
	console.log("CommentsList Rendered for postId:", postId, visible);
	if (commentsLoading[postId]) return <CommentsSkeleton />;

	return (
		<div>
			{visible.map((c, i) => (
				<div key={String(c.id ?? i)} className="p-2 border-b border-gray-200">
					<div className="text-sm">{c.body}</div>
					<div className="text-xs text-gray-500">— {c.name}</div>
					<div className="mt-2">
						{c.state === "pending" && (
							<span className="text-orange-500 mr-2">Pending</span>
						)}
						{c.state === "failed" && (
							<>
								<span className="text-red-500 mr-2">Failed</span>
								<Button
									onClick={() => retryComment(postId, c)}
									className="mr-2">
									Retry
								</Button>
							</>
						)}

						<Button
							onClick={() => deleteComment(postId, c.id)}
							className="mr-2">
							Delete
						</Button>

						{moderatorMode && (
							<>
								<Button
									onClick={() => approveComment(postId, c.id)}
									className="mr-2">
									Approve
								</Button>
								<Button onClick={() => rejectComment(postId, c.id)}>
									Reject
								</Button>
							</>
						)}
					</div>
				</div>
			))}

			<AddCommentForm onAdd={(body: string) => addComment(postId, body)} />
		</div>
	);
}
