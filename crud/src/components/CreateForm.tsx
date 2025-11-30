import React, { useState } from "react";

type CreateFormProps = {
  onSave: (content: string) => void;
  onClose: () => void;
};

function CreateForm({ onSave, onClose }: CreateFormProps) {
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    if (!content) {
      return;
    }

    e.preventDefault();
    onSave(content);
  };

  return (
    <form className="create-form" onSubmit={handleSubmit}>
      <label className="label">
        Текст:
        <input
          className="input"
          type="text"
          value={content}
          onChange={e => setContent(e.target.value)}
        />
      </label>
      <div className="create-form__actions">
        <button className="button" type="submit">Сохранить</button>
        <button className="button" type="button" onClick={onClose}>Закрыть</button>
      </div>
    </form>
  );
}

export default CreateForm;
