const cl = console.log;

let baseURl = "https://jsonplaceholder.typicode.com";

const commentForm = document.getElementById("commentForm");
const name = document.getElementById("name");
const email = document.getElementById("email");
const postId = document.getElementById("postId");
const body = document.getElementById("body");

const addButton = document.getElementById("addButton");
const updateButton = document.getElementById("updateButton");

const commentContainer = document.getElementById("commentContainer");

let commentArr = [];

function snackbar(msg, icon) {
  swal.fire({
    title: msg,
    icon: icon,
    timer: 2000,
  });
}


function tooltip() {
  $(function () {
    $('[data-toggle="tooltip"]').tooltip();
  });
}

let postUrl = `${baseURl}/comments`;

const spinner = document.getElementById("spinner");

async function fetchData(){

  spinner.classList.remove('d-none');

  try{
    let res = await fetch(postUrl,{
      method : 'GET',
      headers : {
        "Content-Type" : "application/json"
      },
      body : null
    })

    let data = await res.json();

    commentArr = data;
    creatComments(commentArr);
     tooltip()
    
  }catch(err){
  snackbar(err,"error")
  }finally{
    spinner.classList.add('d-none');
  }
}

fetchData();
function creatComments(data) {
  let result = "";
  data.forEach((element) => {
    result += `
          <div class= "col-md-3 mt-4" id="${element.id}">
            <div class="card shadow h-100 d-flex flex-column">
                <div class="card-header">
                <div data-toggle="tooltip" data-placement="top" title="${element.name}"><strong>${element.name}</strong></div>
              </div>
              <div class="card-body">
                  <div><strong>Email : ${element.email}</strong></div>
                  <div class="mt-4">${element.body}</div>
                  <div><strong>${element.postId}</strong></div>
              </div>
              <div class="card-footer d-flex justify-content-between border-primary" >
                  <button class="btn btn-light  border-info" onclick="onEdit(this)"><i class="fa-solid text-info fa-pen-to-square" ></i></button>
                  <button class="btn btn-light border-danger " onclick="onDelete(this)"><i class="fa-solid text-danger fa-trash"></i></button>
              </div>
            </div>
           </div>
           `;
  });

  commentContainer.innerHTML = result;
}


async function submitComments(params) {
  params.preventDefault();
spinner.classList.remove('d-none');

  let newObj = {
    name: name.value,
    email: email.value,
    body: body.value,
    postId: postId.value,
  }

  commentArr.unshift(newObj)

  try{
    let res = await fetch(postUrl,{
      method: "POST",
      headers : {
        "Content-Type" : "application/json"
      },
      body: JSON.stringify(newObj)
    })

    let data = await res.json();
    newObj.id = data.id;
    
    creatSingleComment(newObj);
     tooltip()
  }catch(err){
  snackbar(err,"error")
  }finally{
    spinner.classList.add('d-none');
  }
}

function creatSingleComment(newObj){
  let div = document.createElement("div");

  div.className = "col-md-3 mt-4";
  div.id = newObj.id;
  div.innerHTML = `<div class="card shadow h-100 d-flex flex-column">
                <div class="card-header">
                <div data-toggle="tooltip" data-placement="top" title="${newObj.name}"><strong>${newObj.name}</strong></div>
              </div>
              <div class="card-body">
                  <div><strong>Email : ${newObj.email}</strong></div>
                  <div class="mt-4">${newObj.body}</div>
                  <div><strong>${newObj.postId}</strong></div>
              </div>
              <div class="card-footer d-flex justify-content-between border-primary" >
                  <button class="btn btn-light  border-info" onclick="onEdit(this)"><i class="fa-solid text-info fa-pen-to-square" ></i></button>
                  <button class="btn btn-light border-danger " onclick="onDelete(this)"><i class="fa-solid text-danger fa-trash"></i></button>
              </div>
            </div>
  `
  commentContainer.prepend(div);
    snackbar(`New Comment add with ID ${newObj.id}`, "success");

}


async function onEdit(ele){

  spinner.classList.remove('d-none');

  let editId = ele.closest(".col-md-3").id;
localStorage.setItem("editId", editId);

  let editUIrl = `${postUrl}/${editId}`;

  try{
    let res = await fetch(editUIrl,{
      method : "GET",
      headers : {
        "Content-Type" : "application/json"
      },
      body: null
    })

    let data = await res.json();

    name.value = data.name;
    email.value = data.email;
    body.value = data.body;
    postId.value = data.postId;
    

    addButton.classList.add('d-none');
    updateButton.classList.remove('d-none');

    
  commentForm.scrollIntoView({
    block: "start",
    behavior: "smooth"
  })


  }catch(err){
  snackbar(err,"error")
  }finally{
    spinner.classList.add('d-none');
  }

}

async function updateComments(){
let updateId = localStorage.getItem("editId");

let updateObj = {
    name: name.value,
    email: email.value,
    body: body.value,
    postId: postId.value,
}
let updateUrl = `${postUrl}/${updateId}`;

try{
  let res= await fetch(updateUrl,{
    method  : "PATCH",
    headers : {
      "Content-Type" : "application/json"
    },
    body : JSON.stringify(updateObj)

    
  })


  let data = await res.json()

updateObj.id = updateId;
updateOnUI(updateObj);
 tooltip()

}catch(err){
  snackbar(err,"error")
  }finally{
    spinner.classList.add('d-none');
  }
}

function updateOnUI(updateObj){

let updateId = localStorage.getItem("editId");


   let div = document.getElementById(updateId);

  div.className = "col-md-3 mt-4";
  div.id = updateObj.id; 
  div.innerHTML = `<div class="card shadow h-100 d-flex flex-column">
                <div class="card-header">
                <div data-toggle="tooltip" data-placement="top" title="${updateObj.name}"><strong>${updateObj.name}</strong></div>
              </div>
              <div class="card-body">
                  <div><strong>Email : ${updateObj.email}</strong></div>
                  <div class="mt-4">${updateObj.body}</div>
                  <div><strong>${updateObj.postId}</strong></div>
              </div>
              <div class="card-footer d-flex justify-content-between border-primary" >
                  <button class="btn btn-light  border-info" onclick="onEdit(this)"><i class="fa-solid text-info fa-pen-to-square" ></i></button>
                  <button class="btn btn-light border-danger " onclick="onDelete(this)"><i class="fa-solid text-danger fa-trash"></i></button>
              </div>
            </div>
  `

   addButton.classList.remove('d-none');
    updateButton.classList.add('d-none');

    snackbar(`Comment update with ID ${updateObj.id}`, "success");

      div.scrollIntoView({
    block: "start",
    behavior: "smooth"
  })
}

async function onDelete(params) {

  spinner.classList.remove('d-none');
  let deleteId = params.closest(".col-md-3").id;

  let deleteUrl = `${postUrl}/${deleteId}`;

  try{
    let res = await fetch(deleteUrl,{
      method : "DELETE",
      headers  : {
        "Content-Type" : "application/json"
      },
      body: null
    })

    let data = await res.json();
   let sfire = await Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed){
    document.getElementById(deleteId).remove();
    snackbar(`Comment Delete with ID ${deleteId}`, "success");

    commentForm.reset();
  }
})
  }catch(err){
  snackbar(err,"error")
  }finally{
    spinner.classList.add('d-none');
  }

}

updateButton.addEventListener("click", updateComments);
commentForm.addEventListener("submit", submitComments);
