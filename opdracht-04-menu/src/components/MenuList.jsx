import MenuItem from "./MenuItem"
import menu from '../data.js'
import data from '../data.js'
import react, {useState} from 'react'
const MenuList = () => {
    const[gerechten, setGerechten] = useState(menu)
    return ( 
        <section class="menu-container">
        {gerechten.map(gerecht=>(
<MenuItem key={gerecht.id} title={gerecht.title} price={gerecht.price} img={gerecht.img} desc={gerecht.desc} />
        ))}
        </section>
     );
}
 
export default MenuList;