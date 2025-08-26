// import Card from "../Card/Card";
// import Button from "../Button/Button";
// import Header from "../Header/Header";
// import Input from "../Input/Input";
// import { useState } from "react";
// import List from "../List/List";

// function Todolist(){
   
//   const [tasks, setTasks] = useState([]);
//   const [input, setInput] = useState('');
//    const [isEditing, setIsEditing] = useState(false);
//   const [currentTaskId, setCurrentTaskId] = useState(null);

//   const handleAddTask = () => {
//     if (input.trim() !== '') {
//       setTasks([...tasks, input.trim()]);
//       setInput('');
//     }
//   };

//   const handleInputChange = (e) => {
//     setInput(e.target.value);
//   };

  
//   const handleEdit =(index)=>{
//     setInput(tasks[index]);
//     setEditIndex(index);
//   };
//   const handleDelete=(index) =>{
//     const updatedTasks=  tasks.filter((_, i) => i !== index);
//     setTasks(updatedTasks);
//   }   
//     return(
//        <Card>
//         <Header title="TODOLIST"/>
//         <input type="text" value={input} onChange={handleInputChange} placeholder="what need to be done?"
//       />
//       <button onClick={handleAddTask}>Add</button>
//       <List name= {tasks}/>
//       <button onClick={()=> onEdit=(handleEdit)}></button>
//       <button onClick={()=> onDelete=(handleDelete)}></button>
     
      
      
// </Card>
//     )
// }

// export default Todolist;
import Card from "../Card/Card";
import Button from "../Button/Button";
import Header from "../Header/Header";
import Input from "../Input/Input";
import { useState } from "react";
import List from "../List/List";

function Todolist() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentTaskId, setCurrentTaskId] = useState(null);

  const handleAddTask = () => {
    if (input.trim() === '') return;

    if (isEditing) {
      const updatedTasks = tasks.map((task, index) =>
        index === currentTaskId ? input.trim() : task
      );
      setTasks(updatedTasks);
      setIsEditing(false);
      setCurrentTaskId(null);
    } else {
      setTasks([...tasks, input.trim()]);
    }

    setInput('');
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleEdit = (index) => {
    setInput(tasks[index]);
    setCurrentTaskId(index);
    setIsEditing(true);
  };

  const handleDelete = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <Card>
      <Header title="TODOLIST" />
      <input
        type="text"
        value={input}
        onChange={handleInputChange}
        placeholder="What needs to be done?"
      />
      <button onClick={handleAddTask}>{isEditing ? "Update" : "Add"}</button>

      {/* Pass tasks and handlers to List */}
      <List tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
    </Card>
  );
}

export default Todolist;
