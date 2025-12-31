import { useState } from "react"
import Product from "../../models/Product"
import ProductCard from "../ProductCard"
import "./style.css"
import Color from "../../models/Color"

const ProductList = () => {

    const [items, setItems] = useState([
        new Product("P0001", "2435 MILITARY DECK PIQUE - MAN", 80, "https://static.ticimax.cloud/4183/uploads/urunresimleri/beyaz-spor-ayakkabi-f-4ba9.jpg", 
            [new Color("", "IRON - IVY GREEN - SP", "", ["https://ayb.akinoncdn.com/products/2023/03/14/2293517/6e5699c5-621d-4630-81d1-528cc92e0c72_size780x780_quality60_cropCenter.jpg"]),
            new Color("", "IRON - IVY GREEN - SP", "", ["https://b2b.kappa-tr.com/assets/B2B/S81417WA23-SP.JPG"]),
            new Color("", "IRON - IVY GREEN - SP", "", ["https://b2b.kappa-tr.com/assets/B2B/S81417WA25-SP.JPG"])
            ]),
        new Product("P0002", "3342 ALPINA ZIP BOX LEATHER - WOMAN", 299, "https://b2b.-./assets/B2B/S81365WF90-SP.JPG",
            [new Color("", "IRON - IVY GREEN - SP", "", ["https://akn-barcin.a-cdn.akinoncloud.com/products/2022/11/03/909317/9222d33a-a717-400a-b84e-bd5b87f2281e_size900x900_cropCenter.jpg"]),
            ]),
        new Product("P0003", "3341 ALPINA BOX LEATHER - WOMAN", 300, "https://b2b.kappa-tr.com/assets/B2B/S81364WF90-SP.JPG",
            [new Color("", "IRON - IVY GREEN - SP", "", ["https://ayb.akinoncdn.com/products/2023/05/08/2297519/9ef75aa5-e25d-4163-9765-55de31b80ffa.jpg"]),
            ]),
        new Product("P0004", "2433 TWISTED HERRINGBONE - MAN", 220, "https://b2b.kappa-tr.com/assets/B2B/S61243WAHL-SP.JPG",
            [new Color("", "IRON - IVY GREEN - SP", "", ["https://akn-barcin.a-cdn.akinoncloud.com/products/2022/11/04/91782/ac75a5d2-c8bf-4fd9-bd79-5bedf65aea02_size900x900_cropCenter.jpg"]),
            new Color("", "IRON - IVY GREEN - SP", "", ["https://b2b.kappa-tr.com/assets/B2B/S8141CWA2B-SP.JPG"]),
            new Color("", "IRON - IVY GREEN - SP", "", ["https://b2b.kappa-tr.com/assets/B2B/S8141CWA2A-SP.JPG"])
            ]),
        new Product("P0005", "2433 WORKWEAR - MAN", 130, "https://b2b.kappa-tr.com/assets/B2B/S8141CWA2A-SP.JPG",
            [new Color("", "IRON - IVY GREEN - SP", "", ["https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa/global/383401/13/sv01/fnd/TUR/w/1000/h/1000/fmt/png"]),
            new Color("", "IRON - IVY GREEN - SP", "", ["https://b2b.kappa-tr.com/assets/B2B/S8123PWA1Q-SP.JPG"]),
            ]),
        new Product("P0006", "2432 WORKWEAR - MAN", 150, "https://b2b.kappa-tr.com/assets/B2B/S8123PWA0U-SP.JPG",
            [new Color("", "IRON - IVY GREEN - SP", "", ["https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa/global/392290/06/sv01/fnd/TUR/w/1000/h/1000/fmt/png"]),
            new Color("", "IRON - IVY GREEN - SP", "", ["https://b2b.kappa-tr.com/assets/B2B/S8123QWA0U-SP.JPG"]),
            ]),
    ])

    return <div className="product-list">
            {items.map((item, index) => {
                return <ProductCard key={index} item={item}></ProductCard>
            })}
        </div>
}

export default ProductList
