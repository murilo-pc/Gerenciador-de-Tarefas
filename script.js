let tasks = []
function addTask(){
    const input = document.getElementById("input");
    const list = document.getElementById("list");
    const iten = document.createElement("li");
    const p = document.createElement("p");
    const button = document.createElement("button");
    list.appendChild(iten);
    p.textContent = input.value;
    button.textContent = "remover";
    button.className = "remove"
    button.onclick = "iten.remove()"
    iten.appendChild(p)
    iten.appendChild(button)
    tasks.push(input.value);
}

