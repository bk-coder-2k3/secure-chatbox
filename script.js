// LOGIN FUNCTION
function login(){

    let username = document.getElementById("username").value.trim()

    if(username === ""){
        alert("Username required")
        return
    }

    sessionStorage.setItem("user",username)

    document.getElementById("loginBox").style.display="none"
    document.getElementById("chatBox").style.display="block"
}


// LOGOUT
function logout(){

    sessionStorage.clear()

    location.reload()
}


// XSS SANITIZATION
function sanitize(input){

    let div = document.createElement("div")
    div.innerText = input

    return div.innerHTML
}


// SEND MESSAGE
function sendMessage(){

    let msgInput = document.getElementById("messageInput")
    let message = msgInput.value.trim()

    if(message===""){
        return
    }

    // sanitize input
    message = sanitize(message)

    // encode message (simulation of encryption)
    let encoded = btoa(message)

    displayMessage(encoded)

    msgInput.value=""
}


// DISPLAY MESSAGE
function displayMessage(encodedMessage){

    let decoded = atob(encodedMessage)

    let msgBox = document.getElementById("messages")

    let msg = document.createElement("div")

    msg.className="message"

    msg.innerText = decoded

    msgBox.appendChild(msg)

}