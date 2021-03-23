var message = document.getElementById("message"),
    btn = document.querySelector(".sendBtn"),
    likeBtn = document.querySelector(".likeBtn")
    // likeBtn2 = document.querySelector(".likeBtn2")



btn.addEventListener("click", e => {
    e.preventDefault()
    if(message.value !== '') {
        const post = {
            message: message.value
        }
        fetch("/post", {
            method: "POST",
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(post)
        })
        .then(res => res.json())
        .then(message => {
            var posts = document.querySelector(".posts")
            var div = document.createElement("div")
            div.setAttribute("class", "post")
            var p = document.createElement("p")
            var small = document.createElement("small")
            // var likeBtn = document.createElement("button")
            // likeBtn.setAttribute("class", "likeBtn")
            
            small.innerText = message.created
            if((/\.(jpg|gif|png|jpeg|webp)$/).test(message.message)) {
                p.innerHTML = `<img src="${message.message}"></img>`
            }else if ((/\.(youtube)/).test(message.message)) {
                p.innerHTML = `<iframe src=${message.message.replace("watch?v=", "embed/")} width="420" height="315" controls></iframe>`
            }else {
                p.innerText = message.message
            }
            
            // likeBtn.innerText = "Like"
            // console.log(likeBtn)
            div.appendChild(p)
            div.appendChild(small)
            // div.appendChild(likeBtn)
            posts.prepend(div)

        })
        .catch(err => {
            throw err
        })
    }

})
// likeBtn.addEventListener("click", e => {
//     e.preventDefault()
//     console.log("User liked the post")
// })


fetch("/messages")
.then(res => res.json())
.then(message => {
    // console.log(message)
    

    for(var i = 0; i < message.length; i++) {
        var posts = document.querySelector(".posts")
        var div = document.createElement("div")
        div.setAttribute("class", "post")
        var p = document.createElement("p")
        var small = document.createElement("small")
        small.innerText = message[i].created
        if(((/\.(jpg|gif|png|jpeg|webp)$/).test(message[i].message))) {
            p.innerHTML = `<img src="${message[i].message}"></img>`
        }else if ((/\.(youtube)/).test(message[i].message)) {
            p.innerHTML = `<iframe src=${message[i].message.replace("watch?v=", "embed/")} width="420" height="315" controls></iframe>`
        }else {
            p.innerText = message[i].message
        }
        div.appendChild(p)
        div.appendChild(small)
        posts.appendChild(div)
    }
    
    
})

// likeBtn2.addEventListener("click", e => {
//     e.preventDefault()
//     console.log("User liked the post")
// })

