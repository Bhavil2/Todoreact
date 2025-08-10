import { useState } from "react";

export function Createtodo() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    return (
        <div>
            <input 
                type="text" 
                placeholder="title" 
                onChange={e => setTitle(e.target.value)} 
            />  
            <br />
            <input 
                type="text" 
                placeholder="description" 
                onChange={e => setDescription(e.target.value)} 
            />
            <br />
            <button
                onClick={function () {
                    fetch("http://localhost:3000/todo", {
                        method: "POST",
                        body: JSON.stringify({
                            title: title,
                            description: description
                        }),
                        headers: {
                            "Content-Type": "application/json"
                        }
                    })
                    .then(res => res.json())
                    .then(json => {
                        alert(JSON.stringify(json));
                    })
                    .catch(err => {
                        console.error("Error:", err);
                        alert("Something went wrong!");
                    });
                }}
            >
                Add a Todo
            </button>
        </div>
    );
}
