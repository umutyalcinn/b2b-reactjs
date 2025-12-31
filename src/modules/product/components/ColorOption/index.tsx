import "./style.css"
const ColorOption = (props: any) => {

    const onColorHoverHandle = () => {
        props.onColorHover(props.index)
    }

    return <span onMouseOver={onColorHoverHandle} className="product-card-color-option" style={{backgroundColor: props.colorHex ?? 'white'}}>
    </span>
}

export default ColorOption
