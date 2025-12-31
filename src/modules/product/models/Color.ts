class Color {
    code: string = ""
    description: string = ""
    hexCode: string = ""
    images: string[] = []

    constructor(code: string, description: string, hexCode: string, images: string[]) {
       this.code = code 
       this.description = description 
       this.hexCode = hexCode 
       this.images = images 
    }
}

export default Color
