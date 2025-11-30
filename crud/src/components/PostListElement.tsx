import type { Post } from "../types";
import { Link } from "react-router";

type PostListElementProps = {
  post: Post;
};

function PostListElement({ post }: PostListElementProps) {
  return (
    <div className="post-list__item">
      <p>
        {post.content}
      </p>
      <Link className="button button--secondary" to={`/posts/${post.id}`}>Открыть</Link>
    </div>
  );
}

export default PostListElement;
