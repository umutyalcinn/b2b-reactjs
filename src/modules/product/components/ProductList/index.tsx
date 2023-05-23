import { useState } from "react"
import Product from "../../models/Product"
import ProductCard from "../ProductCard"
import "./style.css"

const ProductList = () => {

    const [items, setItems] = useState([
        new Product("P0001", "2435 MILITARY DECK PIQUE - MAN", 100, "https://b2b.kappa-tr.com/assets/B2B/S81417WA23-SP.JPG"),
        new Product("P0002", "3342 ALPINA ZIP BOX LEATHER - WOMAN", 100, "https://b2b.kappa-tr.com/assets/B2B/S81365WF90-SP.JPG"),
        new Product("P0003", "3341 ALPINA BOX LEATHER - WOMAN", 100, "https://b2b.kappa-tr.com/assets/B2B/S81364WF90-SP.JPG"),
        new Product("P0004", "2433 TWISTED HERRINGBONE - MAN", 100, "https://b2b.kappa-tr.com/assets/B2B/S61243WAHL-SP.JPG"),
        new Product("P0005", "2433 WORKWEAR - MAN", 100, "https://b2b.kappa-tr.com/assets/B2B/S8141CWA2A-SP.JPG"),
        new Product("P0006", "2432 WORKWEAR - MAN", 100, "https://b2b.kappa-tr.com/assets/B2B/S8123PWA0U-SP.JPG"),
    ])

    return <div className="product-list">
            {items.map((item, _) => {
                return <ProductCard item={item}></ProductCard>
            })}
        </div>
}

export default ProductList
