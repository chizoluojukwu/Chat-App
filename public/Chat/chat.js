var socket = io()

var message = document.getElementById("message"),
    btn = document.getElementById("submit"),
    logout = document.querySelector(".dropbtn")

var username = GetQuery("username")
var room = GetQuery("room")


$(".room-title").text(room)

function dropDown() {
    document.getElementById("dropDown").classList.toggle("show")
}

logout.addEventListener("click", e => {
    socket.emit("disconnect")
})

function darkMode() {
    var dark = document.querySelector(".container-fluid").classList.toggle("dark-theme")
    document.body.style = "background-color: rgb(34, 27, 46);"
    document.querySelector("#dropDown").style = "background-color: black; color:white;"
    
    if(!dark) {
        document.body.style = "background-color: white;"
        document.querySelector("#dropDown").style = "background-color: white;"
        document.querySelector(".list-group-item").style = "background: white; color: white;"
        console.log("not in dark mode")

    }
    
    var messagesMode = document.querySelector(".list-group-item")
    if(messagesMode) {
        messagesMode.style = "background: black; color: white; border: 10px, solid, white;"
    }
}

btn.addEventListener("click", e => {
    e.preventDefault()
    socket.emit("userMsg", {
        name: username,
        text: message.value 
    })
    message.value = ""
})





socket.on("userMsg", data => {
    var messages = document.querySelector(".list-group")
    var message = document.createElement("li")
    message.setAttribute("class", "list-group-item")
    //message.appendChild(document.createTextNode(data.text))
    message.innerHTML = "<strong><i>" + data.name +": " + " "+ data.text + "</i></strong>"
    console.log(message)
    messages.append(message)
})
