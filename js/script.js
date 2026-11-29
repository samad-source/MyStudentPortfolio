function addTask() {

let taskInput =
document.getElementById("taskInput");

let taskText =
taskInput.value;

if(taskText === "") {
alert("Enter a task");
return;
}

let li =
document.createElement("li");

li.textContent =
taskText;

let completeBtn =
document.createElement("button");

completeBtn.innerText =
"Complete";

completeBtn.onclick =
function() {

li.style.textDecoration =
"line-through";

};

let deleteBtn =
document.createElement("button");

deleteBtn.innerText =
"Delete";

deleteBtn.onclick =
function() {

li.remove();

};

li.appendChild(completeBtn);

li.appendChild(deleteBtn);

document
.getElementById("taskList")
.appendChild(li);

taskInput.value = "";

}

document.addEventListener(
"DOMContentLoaded",
function(){

let form =
document.getElementById(
"contactForm"
);

if(form){

form.addEventListener(
"submit",
function(event){

event.preventDefault();

let name =
document.getElementById(
"name"
).value;

let email =
document.getElementById(
"email"
).value;

let phone =
document.getElementById(
"phone"
).value;

let message =
document.getElementById(
"message"
).value;

if(
name === "" ||
email === "" ||
phone === "" ||
message === ""
){

alert(
"All fields are required"
);

return;
}

let emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(
!emailPattern.test(email)
){

alert(
"Invalid email"
);

return;
}

let phonePattern =
/^[0-9]+$/;

if(
!phonePattern.test(phone)
){

alert(
"Phone must contain digits only"
);

return;
}

alert(
"Form Submitted Successfully"
);

});

}

});