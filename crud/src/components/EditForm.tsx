import type { Post } from "../types";
import React, { useState } from "react";

type EditFormProps = {
  post: Post;
  onUpdate: (post: Post) => void;
  onClose: () => void;
}

function EditForm({ post, onUpdate, onClose }: EditFormProps) {
  const [content, setContent] = useState(post.content);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ ...post, content });
  };

  return (
    <form className="edit-form" onSubmit={handleSubmit}>
      <label className="label">
        Текст:
        <input
          className="input"
          type="text"
          value={content}
          onChange={e => setContent(e.target.value)}
        />
      </label>
      <div className="edit-form__actions">
        <button className="button" type="submit">Сохранить</button>
        <button className="button" type="button" onClick={onClose}>Назад</button>
      </div>
    </form>
  );
}

export default EditForm;
