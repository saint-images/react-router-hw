import type { Post } from "../types";
import { useNavigate } from "react-router";

type PostViewProps = {
  post: Post | null;
  loading: boolean;
  id?: string;
  onEditModeEnter: () => void;
  onDelete: () => void;
};

function PostView({ post, loading, id, onEditModeEnter, onDelete }: PostViewProps) {
  const navigate = useNavigate();

  if (!id) {
    return (
      <div className="post-view">
        <p className="post-view__notfound">No post specified</p>
        <button
          className="button"
          type="button"
          onClick={() => navigate('/posts/')}
        >Back</button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="post-view">
        <p className="post-view__loading">Loading...</p>
        <button
          className="button"
          type="button"
          onClick={() => navigate('/posts/')}
        >Back</button>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="post-view">
        <p className="post-view__notfound">Post not found</p>
        <button
          className="button"
          type="button"
          onClick={() => navigate('/posts/')}
        >Back</button>
      </div>
    );
  }

  return (
    <div className="post-view">
      <div className="post-view__content">
        <p>{post.content} ({(new Date(post.created)).toLocaleString()})</p>
      </div>
      <div className="post-view__actions">
        <button className="button" type="button" onClick={onEditModeEnter}>Редактировать</button>
        <button className="button" type="button" onClick={onDelete}>Удалить</button>
        <button
          className="button"
          type="button"
          onClick={() => navigate('/posts/')}
        >Назад</button>
      </div>
    </div>
  );
}

export default PostView;
