const API = "https://backend-list-7emy.onrender.com";


const token = localStorage.getItem("token");


if(!token){

    location.href="login.html";

}



// LOAD ANIMALS
async function loadAnimals(){

    try{

        const response = await fetch(
            `${API}/animals`,
            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }
        );


        if(response.status === 401){

            logout();
            return;

        }


        const data = await response.json();


        let html = "";


        data.animals.forEach(a=>{

            html += `

            <tr>

                <td>${a.id}</td>

                <td>${a.name}</td>

                <td>${a.numLegs}</td>


                <td>


                <button onclick='editAnimal(
                    ${a.id},
                    ${JSON.stringify(a.name)},
                    ${a.numLegs}
                )'>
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


    }catch(error){

        console.log(error);

        alert("Unable to load animals");

    }

}



// ADD ANIMAL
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

                Authorization:`Bearer ${token}`

            },


            body:JSON.stringify({

                name,

                numLegs:Number(numLegs)

            })


        }
    );


    document.getElementById("name").value="";
    document.getElementById("legs").value="";


    loadAnimals();


}



// SHOW UPDATE FORM
function editAnimal(id,name,numLegs){


    document.getElementById("editId").value = id;


    document.getElementById("editName").value = name;


    document.getElementById("editLegs").value = numLegs;



    // SHOW UPDATE BOX
    document.getElementById("updateBox").style.display="block";


}



// UPDATE ANIMAL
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

                Authorization:`Bearer ${token}`

            },


            body:JSON.stringify({

                name,

                numLegs:Number(numLegs)

            })

        }

    );


    const data = await response.json();


    console.log(data);



    loadAnimals();



    // HIDE UPDATE FORM AFTER SAVE
    document.getElementById("updateBox").style.display="none";


}



// DELETE ANIMAL
async function deleteAnimal(id){


    if(!confirm("Delete this animal?")){

        return;

    }


    await fetch(

        `${API}/animals/${id}`,

        {

            method:"DELETE",

            headers:{

                Authorization:`Bearer ${token}`

            }

        }

    );


    loadAnimals();


}



// LOGOUT
function logout(){


    localStorage.removeItem("token");


    location.href="login.html";


}



// BACKGROUND
async function getFoxgirl(){


    try{


        const response =
        await fetch(
        "https://api.nekosia.cat/api/v1/images/foxgirl"
        );


        const data =
        await response.json();



        document.body.style.backgroundImage =
        `url(${data.image.original.url})`;



    }catch(error){


        console.log(error);


    }


}



loadAnimals();


getFoxgirl();


setInterval(getFoxgirl,30000);