import Color from "./Color"

class Product {
    itemCode: string
    itemDescription: string
    price: number
    imageUrl: string
    colors: Color[]

    constructor(itemCode: string, itemDescription: string, price: number, imageUrl: string, colors: Color[]){
        this.itemCode = itemCode
        this.itemDescription = itemDescription
        this.price = price
        this.imageUrl = imageUrl
        this.colors = colors
    }
}

export default Product
