let inputs = document.querySelectorAll("input");
let form = document.querySelector("form");
let main = document.querySelector(".main")

form.addEventListener("submit", function(val){
    val.preventDefault();

    let card = document.createElement("div");
    card.classList.add("card");

    let profile = document.createElement("div");
    profile.classList.add("profile");

    let img = document.createElement("img")
    img.setAttribute("src",val.target[3].value)

    let h1 = document.createElement("h1")
    h1.textContent = val.target[0].value

    let h3 = document.createElement("h3")
    h3.textContent = val.target[1].value

    let b = document.createElement("b")
    b.textContent = val.target[2].value

    profile.appendChild(img);
    card.appendChild(profile);
    card.appendChild(h1);
    card.appendChild(h3);
    card.appendChild(b);

    main.appendChild(card)
    
})