import type { Post } from "../types";
import PostListElement from "./PostListElement";

type PostListProps = {
  posts: Post[];
};

function PostList({ posts }: PostListProps) {
  return (
    <div className="post-list">
      {posts.map((post) => <PostListElement key={post.id} post={post} />)}
    </div>
  );
}

export default PostList;
