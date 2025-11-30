import { useEffect, useState } from "react";
import type { Post } from "../types";
import { useParams, useNavigate } from "react-router";
import PostView from "./PostView";
import EditForm from "./EditForm.tsx";

function ViewPage() {
  const navigate = useNavigate();
  const [post, setPost] = useState<Post | null>(null);
  const [isEditMode, setEditMode] = useState<boolean>(false);

  const { id } = useParams();

  const refreshPost = () => {
    if (!id) {
      return Promise.reject();
    }

    return fetch(`http://localhost:7070/posts/${id}`)
      .then((response) => response.json())
      .then(({ post }) => setPost(post))
      .catch(() => setPost(null))
    ;
  };

  const savePost = (updatedPost: Post) => {
    return fetch(`http://localhost:7070/posts/${id}`, {
      method: "PUT",
      body: JSON.stringify(updatedPost)
    })
      .catch(() => setPost(null))
    ;
  };

  const deletePost = () => {
    if (!id) {
      return Promise.reject();
    }

    return fetch(`http://localhost:7070/posts/${id}`, { method: "DELETE" });
  }

  useEffect(() => {
    refreshPost();
  }, [id]);

  const onUpdate = (updatedPost: Post) => {
    setEditMode(false);
    setPost(null);
    savePost(updatedPost)
      .then(() => {
        refreshPost();
      })
    ;
  };

  const onEditFormClose = () => {
    setEditMode(false);
  };

  if (isEditMode && post) {
    return (
      <div className="page">
        <EditForm
          post={post}
          onUpdate={onUpdate}
          onClose={onEditFormClose}
        />
      </div>
    );
  }

  const onDelete = () => {
    deletePost().then(() => {
      navigate("/");
    });
  };

  return (
    <div className="page">
      <PostView
        post={post}
        loading={!!id && !post}
        id={id}
        onEditModeEnter={() => setEditMode(true)}
        onDelete={onDelete}
      />
    </div>
  );
}

export default ViewPage;
