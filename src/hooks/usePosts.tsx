import PostsContext from "@/context/PostsContext";
import { useContext } from "react";

export function usePosts() {
	const ctx = useContext(PostsContext);
	if (!ctx) throw new Error("usePosts must be used within PostsProvider");
	return ctx;
}
