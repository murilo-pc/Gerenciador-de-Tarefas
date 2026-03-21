const input = document.getElementById("input");

function addTask(){
    if(input.value != ""){
        const list = document.getElementById("list");
        const iten = document.createElement("li");
        const p = document.createElement("p");
        const button = document.createElement("button");

  
        list.appendChild(iten);
        p.textContent = input.value;
        button.textContent = "remover";
        button.className = "remove";

        button.onclick = function(){
            iten.classList.add("remove_anim")
            iten.addEventListener("animationend", () =>{
            iten.remove(); 
            }, {once: true});
            
        };
        iten.appendChild(p);
        iten.appendChild(button);
        input.value = "";
    


    }else{

        const add = document.getElementById("add")
        add.classList.add("error");
        add.addEventListener('animationend', () =>{
            add.classList.remove("error");
        }, { once: true });
    }

}

input.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        addTask();
    }
});
