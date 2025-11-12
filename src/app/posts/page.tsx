import { PostsProvider } from "@/context/PostsProvider";
import PostsWrapper from "@/components/wrapper/posts/Posts";
import { Metadata } from "next";

export const metadata: Metadata = {
	title: "Posts",
	description: "A list of all posts.",
};

export default function Posts() {
	return (
		<PostsProvider>
			<PostsWrapper />
		</PostsProvider>
	);
}
