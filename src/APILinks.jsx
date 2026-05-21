import { useEffect , useState } from "react";
import "./APILinks.css";
import React from "react";


//------------------------New API ------------------------//

// const BaseApi = 'https://reststop.randomhouse.com';
// const API_ID = 'https://www.googleapis.com/books/v1/volumes';
// const API_Key = 'AIzaSyBUbP-zpN7TKJtY4dizSAZr2VGsXpMOdK8';
// const query = 'nature'
// const url = `${API_ID}?q=${query}&key=${API_Key}`;
// ............


export const useFetchData = (url)=>{

  const [data , setData] = useState(null);
  const [loading , setLoading] = useState(true);
  const [error , setError] = useState(null);
  
  useEffect(()=>{
 

    setLoading(true);
    setError(null);
    setData(null);

    const isInvalidUrl = !url || url.includes('?q=&');
    if (isInvalidUrl) {
      setLoading(false);
      setError(new Error("URL or query is missing/empty."));
      return;
    }

    const fetchData = async ()=>{
      
      
      
    try{
      const response = await fetch(url);
          if (!response.ok) {
          const responseErrorText  = await response.text();
          console.error("useFetchData: HTTP error response text:", responseErrorText );
          throw new Error(`Network response was not ok Status:  ${response.status} - ${responseErrorText }`);
        }
      const fetchedResult = await response.json();
      setData(fetchedResult);
       
    } 
    catch (err){
      
      console.error("useFetchData: Error caught during fetch:", err);
      setError(err.message);
    }
    finally{
      console.log("useFetchData: Loading set to false.");
      setLoading(false)
    }
    
     
}
fetchData();
},[url])
return { data, loading, error };
}










// const APILinks = ()=>{
    
// const [loading, setLoading]=useState(true);

// const [data, setData] = useState(null);

// useEffect(()=>{
//     fetch(`${url}`)
//     .then(response => response.json())
//     .then(data => {setLoading(false); setData(data); console.log(data)})
//     .catch(err => {
//         setLoading(false)
//         return(<p>There is an error no data comes ${err}</p>)
//     })
// },[])

// if (loading){
//     return( <h1>Loading...</h1>)
// }

// const handleReadMore = ()=>{
//   document.querySelector('id')
// }
//  const cards =   data.items.map((book , i)=>{
//       const SingleBook = book.volumeInfo ;

//    return(
//         <div className="card" style={{ width: '22rem' }} key={i}>
//         <img src={SingleBook.imageLinks.thumbnail} className="card-img-top" alt="..." />
//         <div className="card-body">
//           <h5 className="card-title">{SingleBook.title} <span>{SingleBook.categories}</span></h5>
//           <p className="card-text">
//            {String(SingleBook.description).slice(0, 300)}...
           
//           </p>
//         </div>
//         <ul className="list-group list-group-flush">
//           <li className="list-group-item">An item</li>
//           <li className="list-group-item">A second item</li>
//           <li className="list-group-item">A third item</li>
//         </ul>
//         <div className="card-body">
//           <a href="#" className="card-link">Card link</a>
//           <a href="#" className="card-link">Another link</a>
//         </div>
//       </div>
  
//  )}

//     )
    
//     return(
//       <div className="Cards">{cards}</div>
      
//     )
  

// }

// export default APILinks;