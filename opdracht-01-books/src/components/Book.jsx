import { useState } from 'react'
const Book = ({ title, author, img }) => {

const[aantalKeerGelezen, setaantalKeerGelezen] =useState(0)
function teller(){
     setaantalKeerGelezen(aantalKeerGelezen + 1)
}
    return (
        <section>
            <h1>{title}</h1>
            <h2>by {author}</h2>
            <img src={img} alt={`Cover van ${title}`} />
            <button onClick={teller}>ik heb dit boek gelezen</button>
            <p>Aantal keer gelezen: {aantalKeerGelezen}</p>
        </section>
    );
};

export default Book;

