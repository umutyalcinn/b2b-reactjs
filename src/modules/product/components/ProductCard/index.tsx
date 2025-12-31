import { faShoppingCart } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useState } from "react"
import Color from "../../models/Color"
import ColorOption from "../ColorOption"
import "./style.css"

const ProductCard = (props:any) => {

    const [currentColorIndex, setCurrentColorIndex] = useState(0)

    const handleColorHover = (index: number) => {
        setCurrentColorIndex(index)
    }

    return <div className="product-card">
        <img className="product-card-image" alt="" src={props.item.colors[currentColorIndex].images[0]}/>
        <h5 className="product-card-text">{props.item.itemCode}</h5>
        <h5 className="product-card-text">{props.item.itemDescription}</h5>
        <h5 className="product-card-text">{props.item.price} €</h5>
        <button className="product-card-add-button"><FontAwesomeIcon className="product-card-add-button-icon" icon={faShoppingCart}/>Kataloğa Ekle</button>
        <div className="product-card-colors">
            {props.item.colors.map((item: Color, index: number) => {
                return <ColorOption color={item} onColorHover={handleColorHover} index = {index}/>
            })}
        </div>
    </div>
}

export default ProductCard
