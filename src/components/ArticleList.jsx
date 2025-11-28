
import ArticleThumbnail from "./ArticleThumbnail"
import "../components/ArticleList.css"
import "../components/ArticleThumbnail.css"
import { useEffect, useState } from "react"

// const liste = [

//     { id: 1, title: "Avant/Aprés", author: "", content: "", image: avant },
//     { id: 2, title: "Plâterie/Peinture", author: "", content: "", image: platrier },
//     { id: 3, title: "Electricité", author: "", content: "", image: elec },
//     { id: 4, title: "Plomberie", author: "", content: "", image: plomb },
//     { id: 5, title: "Carrelage", author: "", content: "", image: carre },
//     { id: 6, title: "Parquet", author: "", content: "", image: parq },
//     { id: 7, title: "Cuisine", author: "", content: "", image: cuis },
//     { id: 8, title: "Serrurerie-Metallerie", author: "", content: "", image: serr }
// ];

function ArticleList() {
    const [articles, setArticles] = useState([]);
    const [value, setValue] = useState("");
    const [filtered, setFiltered] = useState(articles);
    // const [searchTerm, setSearchTerm] = useState("");

    function handleChange(event) {
        const query = event.target.value;
        setValue(query);
    }

    useEffect(() => {
        fetch("http://localhost:3001/articles")
            .then(response => response.json())
            .then(data => {
                setArticles(data);
                setFiltered(data);
            });
    }, [])

    useEffect(() => {
        const filtered = articles.filter(article => article.title.toLowerCase().includes(value.toLowerCase()))
        setFiltered(filtered);
    }, [value]);

    return (
        <>
            <input type="text" onChange={handleChange} />
            <section className="cards">
                {filtered.map((article) => (
                    <ArticleThumbnail
                        key={article.id}
                        article={article}
                    />
                ))}
            </section>
        </>


    )
}
export default ArticleList;
// <div className="cards">
// <ArticleThumbnail/>
// <ArticleThumbnail/>
// <ArticleThumbnail/>
// <ArticleThumbnail/>
// <ArticleThumbnail/>
// <ArticleThumbnail/>
// <ArticleThumbnail/>
// <ArticleThumbnail/>
// </div>





// {
//   "articles" : [
//     {
//       "id" : " 1 " ,
//       "title" : " Angular 16 : Les nouveautés " ,
//       "content" : " Les nouveautés d'Angular 16 incluent... " ,
//       "createdAt" : " 2023-05-01 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 233 ,
//       "isPublished" : true ,
//       "categoryName" : " Angular " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 2 " ,
//       "title" : " Développer une API REST " ,
//       "content" : " Développer une API REST nécessite de bonnes pratiques... " ,
//       "createdAt" : " 2023-04-15 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 99 ,
//       "isPublished" : true ,
//       "categoryName" : " API " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 3 " ,
//       "title" : " Pourquoi TypeScript est essentiel ? " ,
//       "content" : " TypeScript apporte de la robustesse au code JavaScript... " ,
//       "createdAt" : " 2023-03-12 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 95 ,
//       "isPublished" : true ,
//       "categoryName" : " JavaScript " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 4 " ,
//       "title" : " Les bases de Spring Boot " ,
//       "content" : " Spring Boot simplifie le développement Java... " ,
//       "createdAt" : " 2023-02-20 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 80 ,
//       "isPublished" : true ,
//       "categoryName" : " Printemps " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 5 " ,
//       "title" : " Introduction à RxJS " ,
//       "content" : " RxJS facilite la gestion des données asynchrones... " ,
//       "createdAt" : " 2023-01-15 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 65 ,
//       "isPublished" : false ,
//       "categoryName" : " JavaScript " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 6 " ,
//       "title" : " Node.js pour les débutants " ,
//       "content" : " Node.js permet d'utiliser JavaScript côté serveur... " ,
//       "createdAt" : " 2023-01-01 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 150 ,
//       "isPublished" : true ,
//       "categoryName" : " JavaScript " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 7 " ,
//       "title" : " Guide de démarrage avec MongoDB " ,
//       "content" : " MongoDB est une base de données NoSQL... " ,
//       "createdAt" : " 2023-03-05 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 45 ,
//       "isPublished" : false ,
//       "categoryName" : " Base de données " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 8 " ,
//       "title" : " Les nouveautés d'Angular 15 " ,
//       "content" : " Découvrez ce qui a changé dans Angular 15... " ,
//       "createdAt" : " 2022-12-01 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 220 ,
//       "isPublished" : true ,
//       "categoryName" : " Angular " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 9 " ,
//       "title" : " Comprendre le routage en React " ,
//       "content" : " Le routage permet de naviguer entre différentes pages... " ,
//       "createdAt" : " 2022-11-11 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 90 ,
//       "isPublished" : true ,
//       "categoryName" : " React " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 10 " ,
//       "title" : " GraphQL vs REST : Lequel choisir ? " ,
//       "content" : " GraphQL et REST sont deux approches pour les API... " ,
//       "createdAt" : " 2022-10-15 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 75 ,
//       "isPublished" : false ,
//       "categoryName" : " API " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 11 " ,
//       "title" : " Créer une application monopage avec React " ,
//       "content" : " Angular facilite la création de SPAs modernes... " ,
//       "createdAt" : " 2022-09-20 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 92 ,
//       "isPublished" : true ,
//       "categoryName" : " React " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 12 " ,
//       "title" : " Utiliser les services dans Angular " ,
//       "content" : " Les services permettent de partager des données... " ,
//       "createdAt" : " 2022-08-12 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 50 ,
//       "isPublished" : true ,
//       "categoryName" : " Angular " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 13 " ,
//       "title" : " Les avantages des Web Components " ,
//       "content" : " Les Web Components permettent de créer des éléments... " ,
//       "createdAt" : " 2022-07-10 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 85 ,
//       "isPublished" : false ,
//       "categoryName" : " Web " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 14 " ,
//       "title" : " Améliorer les performances de son API " ,
//       "content" : " Optimiser une API est essentiel pour une bonne UX... " ,
//       "createdAt" : " 2022-06-20 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 130 ,
//       "isPublished" : true ,
//       "categoryName" : " API " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 15 " ,
//       "title" : " Les hooks dans React " ,
//       "content" : " Les hooks offrent une nouvelle façon de gérer l'état... " ,
//       "createdAt" : " 2022-05-05 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 78 ,
//       "isPublished" : true ,
//       "categoryName" : " React " ,
//       "isLiked" : false
//     },
//     {
//       "id" : " 16 " ,
//       "title" : " Introduction aux Progressive Web Apps (PWA) " ,
//       "content" : " Les PWA combinent les avantages des applications et des sites... " ,
//       "createdAt" : " 2022-04-01 " ,
//       "image" : " https://placehold.co/150x150 " ,
//       "likeCount" : 60 ,
//       "isPublished" : true ,
//       "categoryName" : " Web " ,
//       "isLiked" : false
//     }
//   ]
// }
