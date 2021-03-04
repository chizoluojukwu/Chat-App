const express = require("express"),
	http = require("http")
const app = express()
const bodyParser = require("body-parser")
const path = require("path")
const server = http.Server(app)
const io = require("socket.io")(server)
app.use(express.static("public"))

app.use(express.static(path.join("/public/Join.index.html")))
app.use(bodyParser.json())

app.get("/", (req, res) => {
	res.sendFile(__dirname + "/public/LandingPage/home.html")
})

app.get("/users", (req, res) => {
	res.send("")
})

io.on("connection", socket => {
	socket.on("userData", (data) => {
		io.emit("userData", data)
		console.log({ data })
	})
	socket.on("userMsg", (data) => {
		// console.log(data)
		if(data.name == "testname") {
			data.name = data.name + "(Admin)"
		}
		io.emit("userMsg", data)
	})
}) 

// const PORT = process.env.PORT || 5000
server.listen(5000, () => console.log("Running on 5000"))
