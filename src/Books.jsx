import BooksNav from "./BooksNav";
import "./Books2.css";
import React, { useEffect, useState } from "react";
import { useFetchData } from "./APILinks";



function Books({search ="" , booksType }) {
  const API_ID = "https://www.googleapis.com/books/v1/volumes";
  const API_Key = "AIzaSyBUbP-zpN7TKJtY4dizSAZr2VGsXpMOdK8";
  const query = booksType;
  const url = `${API_ID}?q=${query}&key=${API_Key}`;
  const { data, loading, error } = useFetchData(url);

  const [windowWidth , setWidth] = useState(window.innerWidth);
  const [filteredData , setFilteredData] = useState([]);
  console.log(data);

  useEffect(() => {
  if (!data?.items) return;

   
    const filteredSearch = data.items.filter(book => {
    
    const title = book.volumeInfo.title?.toLowerCase() || "";
    const description = book.volumeInfo.description?.toLowerCase() ||"";
    const author = (book.volumeInfo?.authors?.join(", ") || "").toLowerCase();

      return (
      title.includes(search.toLowerCase())||
      description.includes(search.toLowerCase())||
      author.includes(search.toLowerCase()));
  });
 
  setFilteredData(filteredSearch);
  console.log(filteredData)
}, [data, search]);


    useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', handleResize);

  return () => {
    window.removeEventListener('resize', handleResize);
  };
}, []);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

 

  const books = filteredData?.map((book, i) => {
  const volumeInfo = book.volumeInfo;
  const image = volumeInfo.imageLinks?.thumbnail || "https://via.placeholder.com/150";
  const authors = volumeInfo.authors || ["Unknown Author"];
  const description = volumeInfo.description || "No description available.";
  const categories = volumeInfo.categories?.join(", ") || "No category";
  const title = volumeInfo.title || "No title available.";
 
    return (
      <div className="card book-card visibile-opacity " style={{ width: "22rem" }} key={i}>
        <img
          src={image}
          className="card-img-top"
          alt="..."
        />
        <div className="card-body visibile-opacity ">
          <h5 className="card-title visibile-opacity ">
            {title.length > 30 ? title.slice(0,30)+"...":title} <p> {windowWidth >= 600 && windowWidth <= 900 ? categories.slice(0,15)+"...." :categories}</p>
          </h5>
          <p className="card-text visibile-opacity ">
             {windowWidth >= 600 && windowWidth <= 900 ? description.slice(0,40)+"...." :description.slice(0,100)+"...."}
          </p>
        </div>
        <ul className="list-group list-group-flush ulStyle">
          {authors.map((author, i) => {

            if (authors.length > 1) {
              if(i <= 1 && windowWidth >=600 && windowWidth <=900){
              return (
                <li>
                  {i + 1}- {author}
                </li>
              );
            }}

            if(authors.length == 1 ){
               return (
                <li>
                   {author}
                </li>
              );
            }
          })}
        </ul>
        <div className="card-body links">
          <a href={book.volumeInfo.previewLink} className="card-link" target="_blank" >
            Preview Link
          </a>
          <a href={book.volumeInfo.infoLink} className="card-link" target="_blank" >
            Info link
          </a>
        </div>
      </div>
    );
  });
  return (
    // <div className="Container ">
     
      <div className="BooksContainer">{books}</div>
    // </div>
  );
}

export default Books;

