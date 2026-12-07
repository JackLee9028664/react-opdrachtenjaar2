const MenuItem = ({title, price, img, desc}) => {
    return ( 
 <section class="menu-item">
    <h1>{title}</h1>
    <h2>€{price}</h2>
    <img src={img} alt={`Cover van ${title}`} />
    <p>{desc}</p>
 </section>
     );
}
 
export default MenuItem;