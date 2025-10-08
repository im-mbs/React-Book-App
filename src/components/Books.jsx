import { useState } from "react"

import { books as booksData} from "../constants/mockData.js"
import CardBook from "./CardBook.jsx"
import SideCard from "./SideCard.jsx"
import SearchBox from "./SearchBox.jsx"

import styles from "./Books.module.css"

function Books() {

  const [books , setBooks] = useState(booksData)
  const [liked , setLiked] = useState([])
  const [search , setSearch] = useState([])

  const handleLikedList = (book , status) => {
    if (status){
      const newLikedList = liked.filter( i => i.id !== book.id);
      setLiked (newLikedList) 
    } else {
      setLiked((liked => [...liked , book]))
    }
  }

  const searchHandler = () => {
    if(search){
      const newBooks = booksData.filter(book => book.title.toLowerCase().includes(search));
      setBooks(newBooks)
    }else{
      setBooks(booksData)
    }
  }

  return (
    <>
      <SearchBox search={search} setSearch={setSearch} searchHandler={searchHandler}/>
      <div className={styles.container}>
          <div className={styles.cards}>
              {books.map(book => (
                  <CardBook key={book.id} data={book} handleLikedList={handleLikedList}/>
              ))}
          </div>
          {!!liked.length && <div className={styles.favorite}>
            <h4>Favorites</h4>
            {liked.map(book => <SideCard key={book.id} data={book} />)}
            </div>}
      </div>
    </>
  )
}

export default Books