import { useState } from "react";
import { Link } from "react-router-dom";

function ArticleThumbnail({ article }) {
    // console.log(article)
    // const article = {
    //     title: "Pourquoi rénover son appartement ?",
    //     content: "Un projet de rénovation d'appartement ? Dans le cadre de l'amélioration de votre habitat ou d'un achat immobilier ? On vous accompagne dans votre projet, de la définition de votre besoin et de l'enveloppe travaux jusqu'aux dernières finitions.",
    //     image: {avant},
    //     author: "Hichem",
    //     createdAt: new Date(),
    //     isPublished: false,
    //     likeCount: 0,
    //     categoryName: 'React',
    // };
    const [coeur, setCoeur] = useState(article.isLiked);

    return (

        <div>
            <figure className="img">
                <img src={`./images/${article.image}`} alt={article.title} />
                <figcaption className="article">
                    <span className="coeur" tabIndex={0} onClick={() => setCoeur(!coeur)}>{coeur ? "❤️" : "🤍" }</span>
                    <h2 tabIndex={0}>{article.title}</h2>
                    {/* <p>{article.content}</p> */}
                    <p tabIndex={0}>{article.author}</p>
                    <Link to={`/articles/${article.id}`}>Lire Article</Link>
                </figcaption>
            </figure>
        </div>
    )
}


export default ArticleThumbnail;