
function Button(props){
    return(
        <button id="Button" onClick={props.onClick} onEdit={props.onEdit}
        onDelete={props.onDelete} >
            {props.text}
            


        </button>
    )


}
export default Button;