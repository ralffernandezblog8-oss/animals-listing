const API =
"https://backend-list-7emy.onrender.com";


const token =
localStorage.getItem("token");


if(!token){

    location.href="login.html";

}



async function loadAnimals(){

    const response = await fetch(
        `${API}/animals`,
        {
            headers:{
                Authorization:
                `Bearer ${token}`
            }
        }
    );


    const data = await response.json();


    let html="";


    data.animals.forEach(a=>{

        html += `

        <tr>

        <td>${a.id}</td>

        <td>${a.name}</td>

        <td>${a.numLegs}</td>


        <td>

        <button onclick="editAnimal(
            ${a.id},
            '${a.name}',
            ${a.numLegs}
        )">
        Edit
        </button>


        <button onclick="deleteAnimal(${a.id})">
        Delete
        </button>


        </td>

        </tr>

        `;

    });


    document.getElementById("list").innerHTML = html;

}


// ADD
async function addAnimal(){


    const name =
    document.getElementById("name").value;


    const numLegs =
    document.getElementById("legs").value;



    await fetch(
        `${API}/animals`,
        {

        method:"POST",

        headers:{

            "Content-Type":"application/json",

            Authorization:
            `Bearer ${token}`

        },


        body:JSON.stringify({

            name,
            numLegs:Number(numLegs)

        })

    });


    loadAnimals();

}



function editAnimal(id,name,numLegs){


    document.getElementById("editId").value = id;

    document.getElementById("editName").value = name;

    document.getElementById("editLegs").value = numLegs;


}



async function updateAnimal(){


    const id =
    document.getElementById("editId").value;


    const name =
    document.getElementById("editName").value;


    const numLegs =
    document.getElementById("editLegs").value;



    const response = await fetch(

        `${API}/animals/${id}`,

        {

        method:"PUT",

        headers:{

            "Content-Type":"application/json",

            Authorization:
            `Bearer ${token}`

        },


        body:JSON.stringify({

            name,

            numLegs:Number(numLegs)

        })

    });


    const data = await response.json();

    console.log(data);


    loadAnimals();


}


// DELETE
async function deleteAnimal(id){


    await fetch(

        `${API}/animals/${id}`,

        {

        method:"DELETE",

        headers:{

            Authorization:
            `Bearer ${token}`

        }

    });


    loadAnimals();

}



// LOGOUT
function logout(){

    localStorage.removeItem("token");

    location.href="login.html";

}



loadAnimals();








async function getFoxgirl() {

    try {

        const response = await fetch("https://api.nekosia.cat/api/v1/images/foxgirl");
        const data = await response.json();

        document.body.style.backgroundImage =
        `url(${data.image.original.url})`;

    } catch (error) {

        console.log(error);

    }

}

getFoxgirl();

setInterval(getFoxgirl,5000);
