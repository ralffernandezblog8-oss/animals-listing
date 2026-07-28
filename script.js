const API = "https://backend-list-7emy.onrender.com/animals";
loadAnimals();

async function loadAnimals(){

    const response = await fetch(API);
    const data = await response.json();

    display(data.animals);

}

function display(list){

    const table=document.getElementById("animalTable");

    table.innerHTML="";

    list.forEach(animal=>{

        table.innerHTML+=`

        <tr>

        <td>${animal.id}</td>
        <td>${animal.name}</td>
        <td>${animal.numLegs}</td>

        <td>

        <button onclick="editAnimal(${animal.id})">Edit</button>

        <button onclick="deleteAnimal(${animal.id})">Delete</button>

        </td>

        </tr>

        `;

    });

}

async function addAnimal(){

    const name=document.getElementById("name").value;

    const numLegs=document.getElementById("legs").value;

    const response=await fetch(API,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            name,
            numLegs:Number(numLegs)
        })

    });

    const data=await response.json();

    alert(data.message);

    loadAnimals();

}

async function searchById(){

    const id=document.getElementById("searchId").value;

    const response=await fetch(API+"/"+id);

    const data=await response.json();

    if(data.id){

        display([data]);

    }else{

        alert(data.message);

    }

}

async function filterLegs(){

    const legs=document.getElementById("filterLegs").value;

    const response=await fetch(API+"?numLegs="+legs);

    const data=await response.json();

    display(data.animals);

}

async function deleteAnimal(id){

    if(!confirm("Delete animal?")) return;

    await fetch(API+"/"+id,{
        method:"DELETE"
    });

    loadAnimals();

}

async function editAnimal(id){

    const name=prompt("New Name");

    const legs=prompt("Number of Legs");

    await fetch(API+"/"+id,{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            name:name,

            numLegs:Number(legs)

        })

    });

    loadAnimals();

}