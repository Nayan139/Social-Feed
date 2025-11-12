import { createContext } from "react";
import { PostsContextValue } from "./PostContext.type";

const PostsContext = createContext<PostsContextValue | null>(null);

export default PostsContext;