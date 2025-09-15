let button=document.querySelector(".top button");
let ul=document.querySelector(".bottom ul");
let input=document.querySelector(".top input");
let category="contacts_product";
let list=document.querySelectorAll(".bottom ul li");

let sidebuttons=document.querySelectorAll(".sidebar ul li");
sidebuttons.forEach(button=>{
  button.addEventListener("click",function(){
    category = button.childNodes[1].textContent.trim();
    
     if (category === "All Task") {
      input.disabled = true;
      button.disabled = true;
      input.placeholder = "Can't add task in All Task view";
    } else {
      input.disabled = false;
      button.disabled = false;
      input.placeholder = "Add a new task......";
    }
    let list=document.querySelectorAll(".bottom ul li");
    list.forEach(li=>{
       if(li.dataset.category!=category){
        li.classList.add("hidden");
       }
       if(li.dataset.category===category || category==="All Task" ){
        li.classList.remove("hidden");
       }
    })

  })
})

function addtask(text)
{
    const li=document.createElement("li");
     li.dataset.category = category;
    
    const cb=document.createElement("input");
    cb.type="checkbox";
    cb.className="inputt"

    const tasktext=document.createElement("div");
    tasktext.className="task-text";

    const uper=document.createElement("p");
    uper.className="uper";
    uper.innerText= text;

    const neeche=document.createElement("p");
    neeche.className="neeche";
    neeche.innerText="Added just now";

    tasktext.append(uper,neeche);

    const actions=document.createElement("div");
    actions.className="actions";

    const more=document.createElement("i");
    more.innerText="more_horiz";
    more.className="material-symbols-outlined";

   const del = document.createElement('i');   
   del.className = 'material-symbols-outlined delete';
   del.textContent = 'delete';
   
   actions.append(more,del);
   li.append(cb,tasktext,actions);


   return li;

}

button.addEventListener("click",function(){
    let newtask=addtask(input.value);
    ul.appendChild(newtask);
    input.value = "";
})

ul.addEventListener("click",function(e){
  if(e.target.classList .contains("delete")){
    e.target.closest("li").remove();
  };
})

input.addEventListener("keydown",function(e){
  if(e.key==="Enter"){
    e.preventDefault();
    button.click();
  }
})

ul.addEventListener("click",function(e){
  if(e.target.classList.contains("inputt")){
    const li=e.target.closest("li");
    const uper=li.querySelector(".uper");

    if (e.target.checked) {
      uper.style.textDecoration = "line-through";
    } else {
      uper.style.textDecoration = "none";
    }
  }
})

function filter(category,li){
  if(li.innerText!=category){
     li.classList.add("hidden");
  }
}

ul.addEventListener("click", function (e) {
  if (e.target.innerText === "more_horiz") {
    let li = e.target.closest("li");
    let p = li.querySelector(".uper");
    let oldtext = p.innerText;

    let edittext = document.createElement("input");
    edittext.type = "text";
    edittext.value = oldtext;
    edittext.className = "edit";

    p.replaceWith(edittext);
    edittext.focus();

    function saveedit() {
      let newtext = edittext.value.trim() || oldtext;
      let newp = document.createElement("p");
      newp.className = "uper";
      newp.innerText = newtext;
      edittext.replaceWith(newp);
    }

    edittext.addEventListener("keydown", (e) => {
      if (e.key === "Enter") saveedit();
    });

    edittext.addEventListener("blur", saveedit);
  }
});








