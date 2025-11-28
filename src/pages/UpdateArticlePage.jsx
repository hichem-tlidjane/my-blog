import react, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../components/Header.css";
import { toast } from "react-toastify";


export default function UpdateArticlePage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();


  useEffect(() => {
    fetch(`http://localhost:3001/articles/${id}`)
      .then((res) => res.json())
      .then((data) => setArticle(data))
  }, [id]);


  function handleSubmit(e) {
    e.preventDefault();
      setIsLoading(true);
      setError(null);

    fetch(`http://localhost:3001/articles/${article.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(article),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Erreur HTTP : ${res.status}`);
        toast.success("Article modifié avec succés !")
        setTimeout(() => navigate("/"), 200);
      })
      .catch((err) => setError(err.message))
  }

  if (isLoading) return <p>Chargement</p>
  if (error) return <p>Erreur : {error}</p>;
  if (article) return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        value={article.title}
        onChange={(e) =>
          setArticle({ ...article, title: e.target.value })
        }
      />
      <input tabIndex={0}
        name="contenu"
        value={article.content}
        onChange={(e) =>
          setArticle({ ...article, content: e.target.value })
        }
      />
       <input tabIndex={0}
        name="auteur"
        value={article.author}
        onChange={(e) =>
          setArticle({ ...article, author: e.target.value })
        }
      />
       <input tabIndex={0}
        name="image"
        value={article.image}
        onChange={(e) =>
          setArticle({ ...article, image: e.target.value })
        }
      />
      <button name="modifier">Modifier</button>
    </form> 
  )

}