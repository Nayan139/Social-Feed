"use client";

import React, { useEffect, useMemo, useState, useCallback } from "react";
import axios from "../service/axiosInterceptor";
import { CommentLocal, Post } from "./PostContext.type";
import PostsContext from "./PostsContext";

const STORAGE_KEY = "approvedCommentsCounts_v1";

function readApprovedCounts(): Record<number, number> {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : {};
	} catch {
		return {};
	}
}

function writeApprovedCounts(map: Record<number, number>) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
	} catch {
		/* ignore */
	}
}

export const PostsProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const [posts, setPosts] = useState<Post[]>([]);
	const [page, setPage] = useState(1);
	const [hasMore, setHasMore] = useState(true);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const [search, setSearch] = useState("");
	const [sort, setSort] = useState<
		"latest" | "most_commented" | "alphabetical"
	>("latest");

	const [openPostId, setOpenPostId] = useState<number | null>(null);
	const [commentsMap, setCommentsMap] = useState<
		Record<number, CommentLocal[]>
	>({});
	const [commentsLoading, setCommentsLoading] = useState<
		Record<number, boolean>
	>({});
	const [moderatorMode, setModeratorMode] = useState(false);

	const [approvedCounts, setApprovedCounts] = useState<Record<number, number>>(
		{}
	);

	useEffect(() => {
		try {
			setApprovedCounts(readApprovedCounts());
		} catch (error) {
			console.error("Failed to read approved counts from localStorage", error);
		}
	}, []);

	const PAGE_LIMIT = 12;

	useEffect(() => {
		// reset and load first page when search changes
		setPosts([]);
		setPage(1);
		fetchPage(1, true);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [search]);

	useEffect(() => {
		// apply simple client-side sorting when approvedCounts or sort changes
		if (!posts.length) return;
		if (sort === "latest") {
			setPosts((p) => [...p].sort((a, b) => b.id - a.id));
		} else if (sort === "alphabetical") {
			setPosts((p) => [...p].sort((a, b) => a.title.localeCompare(b.title)));
		} else if (sort === "most_commented") {
			setPosts((p) =>
				[...p].sort((a, b) => {
					const ca =
						(commentsMap[a.id]?.length || 0) + (approvedCounts[a.id] || 0);
					const cb =
						(commentsMap[b.id]?.length || 0) + (approvedCounts[b.id] || 0);
					return cb - ca;
				})
			);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [sort, approvedCounts]);

	const fetchPage = useCallback(
		async (p: number, replace = false) => {
			setLoading(true);
			setError(null);
			try {
				const params: Record<string, unknown> = {
					_page: p,
					_limit: PAGE_LIMIT,
				};
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				if (search.trim()) (params as any).title_like = search.trim();
				const res = await axios.get("/posts", { params });
				const data = (res.data as Post[]) || [];
				setHasMore(data.length === PAGE_LIMIT);
				setPosts((prev) => (replace ? data : [...prev, ...data]));
			} catch (err) {
				setError((err as Error)?.message || "Failed to load posts");
			} finally {
				setLoading(false);
			}
		},
		[search]
	);

	const fetchNext = useCallback(() => {
		if (!hasMore || loading) return;
		const next = page + 1;
		setPage(next);
		fetchPage(next);
	}, [hasMore, loading, page, fetchPage]);

	const toggleOpen = useCallback(
		async (postId: number) => {
			const newOpen = openPostId === postId ? null : postId;
			setOpenPostId(newOpen);
			if (newOpen && !commentsMap[postId]) {
				setCommentsLoading((s) => ({ ...s, [postId]: true }));
				try {
					const res = await axios.get(`/posts/${postId}/comments`);
					const raw = res.data as unknown as Array<Record<string, unknown>>;
					const loaded: CommentLocal[] = (raw || []).map((c) => ({
						postId,
						id: Number(c["id"]) || Math.floor(Math.random() * 1e9),
						name: typeof c["name"] === "string" ? (c["name"] as string) : "",
						email: typeof c["email"] === "string" ? (c["email"] as string) : "",
						body: typeof c["body"] === "string" ? (c["body"] as string) : "",
						state: "approved",
					}));
					setCommentsMap((m) => ({ ...m, [postId]: loaded }));
				} catch {
					setCommentsMap((m) => ({ ...m, [postId]: [] }));
				} finally {
					setCommentsLoading((s) => ({ ...s, [postId]: false }));
				}
			}
		},
		[openPostId, commentsMap]
	);

	const addComment = useCallback(async (postId: number, body: string) => {
		if (!body.trim()) return;
		const tempId = `c-temp-${Date.now()}`;
		const optimistic: CommentLocal = {
			postId,
			id: tempId,
			name: "You",
			body,
			state: "pending",
		};
		setCommentsMap((m) => ({
			...m,
			[postId]: [...(m[postId] || []), optimistic],
		}));
	}, []);

	const retryComment = useCallback(
		async (postId: number, comment: CommentLocal) => {
			if (comment.state !== "failed") return;
			setCommentsMap((m) => ({
				...m,
				[postId]: (m[postId] || []).map((c) =>
					c.id === comment.id ? { ...c, state: "pending" } : c
				),
			}));
		},
		[]
	);

	const approveComment = useCallback(
		(postId: number, commentId: number | string) => {
			setCommentsMap((m) => ({
				...m,
				[postId]: (m[postId] || []).map((c) =>
					c.id === commentId ? { ...c, state: "approved" } : c
				),
			}));
			setApprovedCounts((prev) => {
				const next = { ...prev, [postId]: (prev[postId] || 0) + 1 };
				writeApprovedCounts(next);
				return next;
			});
		},
		[]
	);

	const rejectComment = useCallback(
		(postId: number, commentId: number | string) => {
			setCommentsMap((m) => ({
				...m,
				[postId]: (m[postId] || []).map((c) =>
					c.id === commentId ? { ...c, state: "rejected" } : c
				),
			}));
		},
		[]
	);

	const deleteComment = useCallback(
		async (postId: number, commentId: number | string) => {
			setCommentsMap((m) => ({
				...m,
				[postId]: (m[postId] || []).filter((c) => c.id !== commentId),
			}));
		},
		[commentsMap]
	);

	const deletePost = useCallback(
		async (postId: number) => {
			const prev = posts;
			setPosts((p) => p.filter((it) => it.id !== postId));
			try {
				await axios.delete(`/posts/${postId}`);
			} catch {
				setPosts(prev);
			}
		},
		[posts]
	);

	const value = useMemo(
		() => ({
			posts,
			loading,
			error,
			hasMore,
			page,
			search,
			setSearch,
			sort,
			setSort,
			moderatorMode,
			setModeratorMode,
			fetchNext,
			toggleOpen,
			openPostId,
			commentsMap,
			commentsLoading,
			addComment,
			retryComment,
			approveComment,
			rejectComment,
			deleteComment,
			deletePost,
			approvedCounts,
		}),
		[
			posts,
			loading,
			error,
			hasMore,
			page,
			search,
			sort,
			moderatorMode,
			openPostId,
			commentsMap,
			commentsLoading,
			approvedCounts,
			fetchNext,
			toggleOpen,
			deleteComment,
			deletePost,
			addComment,
			approveComment,
			rejectComment,
			retryComment,
		]
	);

	return (
		<PostsContext.Provider value={value}>{children}</PostsContext.Provider>
	);
};
