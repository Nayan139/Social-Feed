export type Post = {
	userId: number;
	id: number;
	title: string;
	body: string;
};

export type CommentState = "pending" | "approved" | "rejected" | "failed";

export type CommentLocal = {
	postId: number;
	id: number | string;
	name: string;
	email?: string;
	body: string;
	state: CommentState;
};

export type PostsContextValue = {
    posts: Post[];
    loading: boolean;
    error: string | null;
    hasMore: boolean;
    page: number;
    search: string;
    setSearch: (v: string) => void;
    sort: "latest" | "most_commented" | "alphabetical";
    setSort: (v: "latest" | "most_commented" | "alphabetical") => void;
    moderatorMode: boolean;
    setModeratorMode: (b: boolean) => void;
    fetchNext: () => void;
    toggleOpen: (postId: number) => void;
    openPostId: number | null;
    commentsMap: Record<number, CommentLocal[]>;
    commentsLoading: Record<number, boolean>;
    addComment: (postId: number, body: string) => Promise<void>;
    retryComment: (postId: number, comment: CommentLocal) => Promise<void>;
    approveComment: (postId: number, commentId: number | string) => void;
    rejectComment: (postId: number, commentId: number | string) => void;
    deleteComment: (postId: number, commentId: number | string) => Promise<void>;
    deletePost: (postId: number) => Promise<void>;
    approvedCounts: Record<number, number>;
};
