import { faShoppingCart } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "./style.css"

const ProductCard = (props:any) => {

    return <div className="product-card">
        <img className="product-card-image" alt="" src={props.item.imageUrl}/>
        <p>{props.item.itemCode}</p>
        <p>{props.item.itemDescription}</p>
        <p>{props.item.price} €</p>
        <button className="product-card-add-button"><FontAwesomeIcon icon={faShoppingCart}/>Kataloğa Ekle</button>
    </div>
}

export default ProductCard
