import { FaBookOpen, FaSearch } from "react-icons/fa";
import styles from "./BooksNav.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import React, { useEffect, useState } from "react";
import Books from "./Books";

const BooksNav = () => {
  const [search, setSearch] = useState("");
  const [size, setSize] = useState(window.innerWidth);
  // const [filteredBooks, setFilteredBooks] = useState(data);

  const handlInputTitle = (e) => {
    setSearch(e.target.value);
    console.log(search);
  };

  const [booksType, setBooksType] = useState("popular");
  const chooseType = (type) => {
    setBooksType(type);
  };

  useEffect(() => {
    const handleResize = () => {
      setSize(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <>
    {/* First Navbar  */}
      <nav
        className={`${styles.nav} d-flex justify-content-between align-items-center`}
      >
        <div className="Logo d-flex align-items-center ">
          <div className={styles.bookIcons}>
            <FaBookOpen />
          </div>
          <h2 className={`${styles.navText}`}>Literary Haven</h2>
        </div>

        <div className={`${styles.search}`}>
          <input
            type="text"
            placeholder={size <= 400 ? "search" : "search Book"}
            className="searchInput"
            value={search}
            onChange={(e) => handlInputTitle(e)}
          />
          <FaSearch className={`${styles.searchIcon}`} />
        </div>
      </nav>


    {/* Type NavBar */}
      <ul
        className={`${styles.types}`}
        
      >
        <li onClick={() => chooseType("psychology")}>Psychology</li>
        <li onClick={() => chooseType("geography")}>Geography</li>
        <li onClick={() => chooseType("culture")}>Culture</li>
        <li onClick={() => chooseType("history")}>History</li>
        <li onClick={() => chooseType("religion")}>Religion</li>
        <li onClick={() => chooseType("fiction")}>Fiction</li>
        <li onClick={() => chooseType("science")}>Science</li>
        <li onClick={() => chooseType("programming")}>Programming</li>
      </ul>
      <Books booksType={booksType} search={search} />
     
    </>
  );
};

export default BooksNav;
