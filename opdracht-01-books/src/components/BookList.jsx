import Book from './Book'
import { useState } from 'react'
import BookCounter from './BookCounter'

const BookList = () => {
  const [books, setBooks] = useState([
    { title: "interesting facts about curious minds", author: "Jordan Maere", img: "/images/book-1.png" },
    { title: "atomic habits", author: "James Clear", img: "/images/book-2.png" },
    { title: "Fairy Tale", author: "Stephen King", img: "/images/book-3.png" }
  ])

  return (
    <section>
       <BookCounter aantal={books.length} />
      {books.map(b => ( <Book  title={b.title} author={b.author} img={b.img} />
      ))}
    </section>
  )
}

export default BookList;