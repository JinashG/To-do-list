import { useState, useEffect } from 'react';
import Header from './Header.js';
import Footer from './Footer.js';

export default function App(){

const[task,setTask] = useState("");
const[tasks,setTasks]= useState(()=>{
const saved = localStorage.getItem("tasks");
return saved ? JSON.parse(saved): [];
});

const addTask =() => {

  if(task.trim()==="") return;
  setTasks([...tasks,{text:task, completed:false}]);
  setTask("");
};

useEffect(()=>{
localStorage.setItem("tasks",JSON.stringify(tasks));
},[tasks]);

const completes = (index) =>{
const newTasks= [...tasks];
newTasks[index].completed=!newTasks[index].completed;
setTasks(newTasks);
};

const deleteTask =(index) => {

  const newtasks= tasks.filter((_,i)=> i !== index);
  setTasks(newtasks);

};

  return(<div>
    <Header/>
    <div className="task-card">
    <input 
     type ="text"
     value={task}
     placeholder="enter a task"
     onChange={(e) => setTask(e.target.value)}
    />
    <button onClick={addTask}>Add</button>
    </div>
    <ul>
      {
        tasks.map((t,index)=> (
          <li key={index}> 
          <span
          onClick= {()=>completes(index)}
          style={{textDecoration :t.completed? "line-through" :"none", cursor : "pointer"}}
          >{t.text}
          </span>

          <button onClick={(e)=>{
           e.stopPropagation();
           deleteTask(index)}
            }>Delete</button>
          </li>
        ))
      }
    </ul>
    
    <Footer/>
    </div>
  );
}

