
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function ArticlePage() {
    const { id } = useParams();
    const [article, setArticle] = useState(null);
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();


    useEffect(() => {
        fetch(`http://localhost:3001/articles/${id}`)
            .then(response => response.json())
            .then(data => {
                setArticle(data);
            }
          
          );
    }, [id])
    if (isLoading) return <p>Chargement...</p>;
    if (error) return <p>Erreur : {error}</p>;
    if (!article) return <p>article introuvable</p>
    if (article) return (
        <div>
            <Link to={`/articles/${article.id}/edit`}>Modifier Article</Link>
            <button tabIndex={0} name='supprimer' onClick={deleteArticle}>Supprimer</button>
            <p tabIndex={0}>{article.title}</p>,
            <p tabIndex={0}>{article.content}</p>
        </div>
    )
     function deleteArticle() {
    fetch(`http://localhost:3001/articles/${id}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Impossible de supprimer l’article");
        }
      })
      .then(() => {
        toast.success("Article supprimé avec succés !")
      setTimeout(() => navigate("/"), 200);
      })
      .catch((err) => {
        console.error(err);
        setError(
          err.message || "Une erreur est survenue lors de la suppression"
        );
      })
    }
}
