import { Routes, Route } from "react-router-dom"
import Books from "./Books"
import Home from "./Home"
import BooksNav from "./BooksNav"
import AvarisHome from "./AvarisHome"

const RouterComponent = ()=>{


    return(
        <Routes>
            <Route path = "/" element = {<Home/>} />
            <Route path = "/books" element = {<BooksNav/>} />
            <Route path = "/Avaris" element = {<AvarisHome/>} />
        </Routes>
    )
}
export default RouterComponent ;