var message = document.getElementById("message"),
    btn = document.querySelector(".sendBtn")

btn.addEventListener("click", e => {
    e.preventDefault()
    if(message.value !== '') {
        const post = {
            message: message.value
        }
        fetch("/post", {
            method: "POST",
            body: JSON.stringify(post),
            headers: {
                'content-type': 'application/json'
            }
        }).then(res => res.json())
        .then(message => {
            var posts = document.querySelector(".posts")
            var div = document.createElement("div")
            div.setAttribute("class", "post")
            var p = document.createElement("p")
            var small = document.createElement("small")
            
            small.innerText = message.created
            p.innerText = message.message
            console.log(p)
            div.appendChild(p)
            div.appendChild(small)
            posts.appendChild(div)

        })
    }

})




