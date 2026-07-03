async function userLogin(){

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    let response =
    await fetch("storage/user.txt");

    let text =
    await response.text();

    let users =
    text.split("\n");

    let found = false;

    users.forEach(user => {

        let data =
        user.trim().split(",");

        if(
            data[0] === email &&
            data[1] === password
        ){
            found = true;
        }

    });

    if(found){

        window.location =
        "dashboard.html";

    }else{

        alert(
            "Invalid Email or Password"
        );

    }
}

function submitComplaint() {
    alert("Complaint Submitted Successfully!")
}


async function adminLogin(){

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    let response =
    await fetch("storage/admin.txt");

    let text =
    await response.text();

    let admins =
    text.split("\n");

    let found = false;

    admins.forEach(admin => {

        let data =
        admin.trim().split(",");

        if(
            data[0] === email &&
            data[1] === password
        ){
            found = true;
        }

    });

    if(found){

        window.location =
        "admindashboard.html";

    }else{

        alert(
            "Invalid Email or Password"
        );

    }
}

function updateStatus(button){

    let row = button.closest("tr");

    let status = row.querySelector(".status-text");
    let select = row.querySelector(".status-select");

    if(select.selectedIndex === 0){
        alert("Please select a status.");
        return;
    }

    status.textContent = select.value;

    status.className = "status-text";

    if(select.value === "Pending"){
        status.classList.add("pending");
    }
    else if(select.value === "Resolved"){
        status.classList.add("resolved");
    }
    else{
        status.classList.add("progress");
    }
}