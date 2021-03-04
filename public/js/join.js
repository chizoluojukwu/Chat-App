var socket = io.connect("http://localhost:5000")

const username = document.getElementById("username"),
    room = document.getElementById("roomname"),
    btn = document.getElementById("submit")

btn.addEventListener("click", (e) => {
    socket.emit("userData", {
        name: username.value,
        room: room.value
    })
})