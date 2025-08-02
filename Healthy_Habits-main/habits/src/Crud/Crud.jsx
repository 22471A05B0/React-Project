import React, { useEffect, useState } from "react";
import "./Crud.css"

const Crud=()=>{
    const [data,setData]=useState(()=>{
        const savedData = localStorage.getItem("crudData");
        return savedData ? JSON.parse(savedData) : [];
    });

    const [currentId,setCurrentId]=useState(null)
    const [isModelOpen,setIsModelOpen]=useState(false);

    const [modalMode,setModalMode]=useState("Insert");
    const [formData,setFormData]=useState({id:"",name:"",email:"",password:""});



   
    useEffect(() => {
        localStorage.setItem('crudData', JSON.stringify(data));
    }, [data]);

    
    const openModel=(mode,id=null)=>{
        setModalMode(mode);
        setIsModelOpen(true); 
        if(mode==="Read"){
            const selectedRow=data.find((item)=>item.id===id);
            setFormData({...selectedRow});//removed ...
        }
        else if(mode==="Update" && id !== null){
            const selectedRow=data.find((item)=>item.id===id);
            setFormData({...selectedRow});//removed ...
            setCurrentId(id)
        }
        else{
            setFormData({ id: "", name: "", email: "" ,password:""});
        }
    };

    const closeModel=()=>{
        setIsModelOpen(false); 
        setFormData({id:"",name:"",email:"",password:""});
        setCurrentId(null);
    };

    const handleInputChange=(e)=>{
        const {name,value}=e.target;
        setFormData({...formData,[name]:value});
    };

    const handleSubmit=(e)=>{
        e.preventDefault();
       
        if (modalMode === "Insert") {
            setData((prevData) => [
                ...prevData,
                { ...formData, id: Date.now().toString() },
            ]);
        } else if (modalMode === "Update") {
            setData((prevData) =>
                prevData.map((item) =>
                    item.id === currentId ? { ...formData } : item
                )
            );
        }
        closeModel();
        
    };

    const handleDelete=(mode,id)=>{
        if(mode==="Delete"){
            // setData(data.filter((item)=>item.id !== id));
            const updatedData = data.filter((item) => item.id !== id);
            setData(updatedData);
            localStorage.setItem("crudData", JSON.stringify(updatedData));
        }
        
    }
    return(
        <div className="crud-body">
            <div className="crud-container">
                <button className="crud-button crud-insert-button" onClick={()=>openModel("Insert")}>INSERT</button>

           {isModelOpen &&(

                <div className="crud-modal">
                    <div className="crud-modal-content">
                        <h3>Insert Data</h3>
                        {(modalMode==="Insert"  || modalMode==="Update")&&(     
                    <form onSubmit={handleSubmit}>
                        {/* //for localstorage onsubmit */}
                            <div>
                                <label>Name:</label>
                                <input type="text" placeholder="username" name="name" value={formData.name} onChange={handleInputChange}/><br/>
                            </div>
                            <div>
                                <label>Email:</label>
                                <input type="email" placeholder="enter email" name="email" value={formData.email} onChange={handleInputChange}/><br/>
                            </div>
                            <div>
                                <label>Password:</label>
                                <input type="text" placeholder="enter Password" name="password" value={formData.password} onChange={handleInputChange}/><br/>
                            </div>
                            </form>
                        )}
                            {modalMode==="Read" &&(
                                <div>
                                    <p>Id:{formData.id}</p>
                                    <p>Name:{formData.name}</p>
                                    <p>Email:{formData.email}</p>
                                    <p>Password:{formData.password}</p>
                                </div>
                            )}
                    <div>
                        <button className="crud-close-btn crud-button" onClick={closeModel}>Close</button>
                        {(modalMode==="Insert" || modalMode==="Update") && (
                        <button className="crud-read-btn crud-button" onClick={handleSubmit}>Submit</button>
                    )}
                    </div>
                    </div>
                    
                </div>
            
           ) }               

                <table className="crud-table">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Password</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item)=>(
                        <tr key={item.id}>
                            

                             <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.password}</td>
                            <td className="crud-actions">
                                <button className="crud-read-btn crud-button" onClick={()=>openModel("Read",item.id)}>Read</button>
                                <button className="crud-update-btn crud-button" onClick={()=>openModel("Update",item.id)}>Update</button>
                                <button className="crud-delete-btn crud-button" onClick={()=>handleDelete("Delete",item.id)}>Delete</button>
                            </td>
                            
                        </tr>
                        ))}
                    </tbody>
                </table>

                
            </div>
        </div>
    )
}

export default Crud;