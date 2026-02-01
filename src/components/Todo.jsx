import React, { useState } from 'react'
import List from './List';
import './Todo.css';


function Todo() {


    const[todoArray,setTodoArray]=useState([
        {task:"i want to meet kcr",time:"12:03:AM"},
        { task: "i want to meet ktr", time: "2pm" },
        { task: "i want to meet balayya", time: "1pm" },
        { task: "i want to meet ka paul", time: "10pm" },
        { task: "i want to meet sharmila", time: "11am" }
    ]);
 
    const[task,setTask]=useState("");
    const [time, setTime] = useState("");
    const[isLoading,setIsLoading]=useState(false);


    const [editTask, setEditTask] = useState("");
    const [editTime, setEditTime] = useState("");


    const [isEditing,setIsEditing]=useState(false);
    const [editIndex,setEditIndex]=useState(null);


    function deleteTask(i){
        let res=window.confirm("want to delete???");
        if(res===false){
            return;
        }
        let newArr=todoArray.filter((item,ind)=>ind!==i)
        setTodoArray(newArr);


    }


    let res=todoArray.map((item,ind,arr)=>{
        return(
            <List task={item.task} time={item.time} index={ind} deleteTask={deleteTask} key={ind} displayEditForm={displayEditForm}/>
        )
    });


    function addTask(e){
        setIsLoading(true);
        e.preventDefault();
        let arr=time.split(":");
        if(arr[0]>12){
            arr[0]=arr[0]-12;
            arr.push("PM");
        }
        else{
            arr.push("AM");
        }
        let updatedTime=arr.join(":");


        let obj={
            task,
            time:updatedTime
        }
        let newArr=[...todoArray];
        newArr.push(obj);
        setTodoArray(newArr);
        setIsLoading(false);
    }


    function displayEditForm(index){
        setEditIndex(index);
        setIsEditing(true);
        setEditTask(todoArray[index].task);
        setEditTime(todoArray[index].time);


    }


    function save(event){
        event.preventDefault();
        let obj={
            task:editTask,
            time:editTime
        }
        console.log(obj);
        let newArr = [...todoArray];
        newArr[editIndex]=obj;
        setTodoArray(newArr);
        setIsEditing(false);
    }


    // function EditForm(){
    //     return(
           
    //     )
    // }


  return (
    <div className='whole'>
        <h1>Todo list App</h1>
        <div className='subwhole'>
            <form onSubmit={addTask} className='content'>
                <input className='text1' type="text"  placeholder='enter task' onChange={(e)=>setTask(e.target.value)} value={task}/>
                <input type="time" placeholder='hh:mm ss' onChange={(e)=>{setTime(e.target.value)}} value={time}/>
                <input type="submit" value={isLoading?"Loading...":"add"}/>
            </form>
        </div>
        <div>
              {res}
        </div>


          <div className='editContainer' style={{display:isEditing?"flex":"none"}}>
              <form className='editForm' onSubmit={save}>
                  <input type="text" onChange={(e) => setEditTask(e.target.value)} value={editTask} placeholder='task' />
                  <input type="text" onChange={(e) => setEditTime(e.target.value)} value={editTime} />
                  <input type="submit" value="update" />
              </form>
              <button onClick={() => setIsEditing(false)}>close</button>
          </div>
    </div>
  )
}



export default Todo
