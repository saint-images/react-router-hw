import { useEffect, useState } from "react";
import type { Post } from "../types";
import PostList from "./PostList";
import { Link } from "react-router";

function MainPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  const refreshPosts = (): Promise<void> => {
    return fetch("http://localhost:7070/posts")
      .then((response) => response.json())
      .then((posts) => setPosts(posts))
    ;
  };

  useEffect(() => {
    refreshPosts();
  }, []);

  return (
    <div className="page">
      <div className="page__actions">
        <Link className="button" to="/posts/new">Создать запись</Link>
      </div>
      <PostList posts={posts} />
    </div>
  );
}

export default MainPage;
