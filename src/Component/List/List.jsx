// import"./List.css"
// function List(props) {


//   return (
   
//     <ul id="abc">
//       {props.name.map((item, index) => (
//         <li key={index}>{item}
        
        
        
        
//         </li>
        


       

        

        
//       ))}
//     </ul>
   
//   );
// }

// export default List;
function List({ tasks, onEdit, onDelete }) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          {task}
          <button onClick={() => onEdit(index)}>Edit</button>
          <button onClick={() => onDelete(index)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default List;
