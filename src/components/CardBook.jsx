import { useState } from "react";
import { AiFillHeart } from "react-icons/ai";

import styles from "./CardBook.module.css"

function CardBook({data  , handleLikedList}) {
  const [like , setLike] = useState(false);

  const {title , image , author , language , pages} = data

  const likeHandler = () => {
    handleLikedList(data , like)
    setLike(like => !like)
  }

  return (
    <div className={styles.card}>
      <img src={image} alt={title}/>
      <div className={styles.info}>
        <h3>{title}</h3>
        <p>{author}</p>
        <div>
          <span>{language}</span>
          <p>{pages} pages</p>
        </div>
      </div>
      <button onClick={likeHandler}>
        <AiFillHeart fontSize="1.8rem" color={like ? "red" : "#e0e0e0"}/>
      </button>
    </div>
  )
}

export default CardBook