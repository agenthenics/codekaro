// $(document).ready(function() {
//     hideErrorBox('error-box');
// });


let users = [];
let userContainer = document.getElementById('user_details');

function clearContainer(){
    userContainer.innerHTML = '';
}

function showUsers(){
    users.forEach((userObj) => {
    let userDiv = document.createElement('div');
    let name = document.createElement('p');
    let mobile = document.createElement('p');
    let email = document.createElement('p');
    let deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerText = 'Delete';
    deleteBtn.addEventListener('click', () => {
        let index = users.indexOf(userObj);
        if (index > -1) {
            users.splice(index, 1);
            clearContainer();
            showUsers();
        }
    });
    userDiv.classList.add('user');
    name.innerText  = userObj.name;
    mobile.innerText = userObj.mobile;
    email.innerText = userObj.email;
    userContainer.appendChild(userDiv); 
    userDiv.appendChild(name);
    userDiv.appendChild(mobile);
    userDiv.appendChild(email);
    userDiv.appendChild(deleteBtn);
    });    
}
  function showErrorBox(msg,className){
    let errorBox = document.querySelector('.'+className);
    errorBox.style.display = 'flex';
    errorBox.innerText = msg;
  }
  function hideErrorBox(className){
    let errorBox = document.querySelector('.'+className);
    errorBox.style.display = 'none';
  }

function validateEmail(email) {   
    for (let i = 0; i < users.length; i++) {
        if (users[i].email === email) {            
            return true;
        }
    }
  }

function validateMobile(mobile) {   
for (let i = 0; i < users.length; i++) {
    if (users[i].mobile === mobile) {            
        return true;
    }
}
}


function addUsr(){
    let name = document.getElementById('username');
    let mobile = document.getElementById('mobile');
    let email = document.getElementById('email');
    hideErrorBox('error-box');
    
        if(validateEmail(email.value)){
            setTimeout(() => {
                showErrorBox('User Email Already Exists','error-box');
            }, 100);
            
        }else if(validateMobile(mobile.value)){
            setTimeout(() => {
                showErrorBox('User Mobile Already Exists','error-box');
            }, 100);
        }else{
            let userObj =  {
                    name : name.value,
                    mobile : mobile.value,
                    email : email.value
                }

                users.push(userObj);       
                clearContainer();
                showUsers();
        }
    
    // let store = document.getElementById('user_details');
    // store.append(users);
}

