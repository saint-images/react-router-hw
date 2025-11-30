import CreateForm from "./CreateForm";
import {useNavigate} from "react-router";

function CreatePage() {
  const onSave = (content: string) => {
    if (!content) {
      return;
    }

    const newPost = {
      id: 0,
      content,
    }

    fetch("http://localhost:7070/posts", {
      method: "POST",
      body: JSON.stringify(newPost)
    })
      .then(() => {
        navigate('/')
      })
    ;
  };

  const navigate = useNavigate();

  const onClose = () => {
    navigate('/');
  };

  return (
    <div className="page">
      <CreateForm onSave={onSave} onClose={onClose} />
    </div>
  );
}

export default CreatePage;
