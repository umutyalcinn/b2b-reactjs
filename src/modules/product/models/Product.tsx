class Product {
    itemCode: string
    itemDescription: string
    price: number
    imageUrl: string

    constructor(itemCode: string, itemDescription: string, price: number, imageUrl: string){
        this.itemCode = itemCode
        this.itemDescription = itemDescription
        this.price = price
        this.imageUrl = imageUrl
    }
}

export default Product
