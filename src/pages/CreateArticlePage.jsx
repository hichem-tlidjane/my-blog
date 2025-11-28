
import react, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../components/Header.css";
import { toast } from "react-toastify";


export default function CreateArticlePage() {
  const [newArticle, setNewArticle] = useState({
    title: "",
    content: "",
    author: "",
    image: ""
  });
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    if (!(newArticle == "")){
    setIsLoading(true);
    fetch("http://localhost:3001/articles", {
      method: "POST",
      body: JSON.stringify(newArticle),
      headers: {
        "Content-Type": "application/json",
      }
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erreur serveur");
        return res.json();
      })
      .then((data) => {
        toast.success("Article crée avec succés !")
        setTimeout(() => navigate("/"), 200);

      })
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false));
  }
  else setError("Veuillez remplir tous les champs");
  }

  if (isLoading) return <p>Chargement...</p>; // Affichage lors du chargement
  if (error) return <p>Erreur : {error}</p>; // Affichage si erreur

  return (

    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Titre"
        value={newArticle.title}
        onChange={(e) =>
          setNewArticle({ ...newArticle, title: e.target.value })
        }
      />
      <input
        type="texte"
        placeholder="Contenu"
        value={newArticle.content}
        onChange={(e) =>
          setNewArticle({ ...newArticle, content: e.target.value })
        }
      />
       <input
        type="texte"
        placeholder="auteur"
        value={newArticle.author}
        onChange={(e) =>
          setNewArticle({ ...newArticle, author: e.target.value })
        }
      />
       <input
        type="texte"
        placeholder="image"
        value={newArticle.image}
        onChange={(e) =>
          setNewArticle({ ...newArticle, image: e.target.value })
        }
      />
      <button type="submit">Créer l’article</button>

    </form>
  )


}



