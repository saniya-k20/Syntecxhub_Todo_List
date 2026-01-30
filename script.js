// ========== DOM ELEMENTS ==========
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const search = document.getElementById("search");
const activeList = document.getElementById("active-list");
const completedList = document.getElementById("completed-list");
const clearBtn = document.getElementById("clear-btn");
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// ========== TODOS ARRAY ==========
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// ========== LOAD THEME ==========
if(localStorage.getItem("theme") === "dark") body.classList.add("dark");

// ========== EVENT LISTENERS ==========
addBtn.addEventListener("click", addTodo);
input.addEventListener("keydown", e => { if(e.key==="Enter") addTodo(); });
search.addEventListener("input", render);
clearBtn.addEventListener("click", clearCompleted);
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("theme", body.classList.contains("dark")?"dark":"light");
});

// ========== FUNCTIONS ==========
function addTodo() {
  const text = input.value.trim();
  if(!text) return;
  todos.unshift({id:Date.now(), text, completed:false});
  input.value="";
  save();
}

function createConfetti() {
  const appCard = document.querySelector('.app');
  const rect = appCard.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < 50; i++) { // number of confetti pieces
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    // Bigger size: 8px - 20px
    const size = Math.random() * 12 + 8;
    confetti.style.width = confetti.style.height = `${size}px`;

    // Pastel colors
    const pastelColors = ['#f9dbe7','#e09ecf','#a5b4fc','#6ee7b7','#fbc4ab','#ffddc1'];
    confetti.style.background = pastelColors[Math.floor(Math.random() * pastelColors.length)];

    // Initial position
    confetti.style.left = `${centerX}px`;
    confetti.style.top = `${centerY}px`;
    confetti.style.opacity = "1";

    document.body.appendChild(confetti);

    // Random motion parameters
    const angle = Math.random() * 2 * Math.PI;
    const distance = Math.random() * 300 + 150;  // how far it goes
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance + 150; // downward bias

    const rotateStart = Math.random() * 360;
    const rotateEnd = rotateStart + (Math.random() * 720 - 360);

    const curveX = Math.random() * 100 - 50; // horizontal drift for curve
    const curveY = Math.random() * 50 - 25;  // vertical wobble for curve
    const bounce = Math.random() * 20 + 5;   // tiny bounce effect

    // Animate confetti
    confetti.animate([
      { transform: `translate(0px, 0px) rotate(${rotateStart}deg)` },
      { transform: `translate(${dx/2 + curveX}px, ${dy/2 - bounce + curveY}px) rotate(${(rotateStart + rotateEnd)/2}deg)` },
      { transform: `translate(${dx + curveX}px, ${dy}px) rotate(${rotateEnd}deg)`, opacity: 0 }
    ], {
      duration: 1800 + Math.random()*400, // random duration for natural look
      easing: "cubic-bezier(0.25, 0.8, 0.25, 1)",
      iterations: 1,
      fill: "forwards"
    });

    // Remove confetti after animation
    setTimeout(() => confetti.remove(), 2200);
  }
}


function render() {
  activeList.innerHTML="";
  completedList.innerHTML="";
  const keyword=search.value.toLowerCase();
  todos.filter(t=>t.text.toLowerCase().includes(keyword)).forEach(todo=>{
    const li=document.createElement("li");
    li.classList.add("show");
    if(todo.completed) li.classList.add("done");
    li.innerHTML=`
      <label class="check">
        <input type="checkbox" ${todo.completed?"checked":""}>
        <span></span>
      </label>
      <span class="task">${todo.text}</span>
      <button class="delete">🗑</button>
    `;
    li.querySelector("input").onclick=()=>{
      todo.completed=!todo.completed;
      li.classList.add("pop");
      setTimeout(()=>li.classList.remove("pop"),250);
      if(todo.completed) createConfetti();
      save();
    };
    li.querySelector(".delete").onclick=()=>{
      li.style.opacity="0";
      li.style.transform="translateX(50px)";
      setTimeout(()=>{ todos=todos.filter(t=>t.id!==todo.id); save(); },300);
    };
    todo.completed?completedList.appendChild(li):activeList.appendChild(li);
    setTimeout(()=>li.classList.add("show"),50);
  });
}

function clearCompleted(){
  todos=todos.filter(t=>!t.completed);
  save();
}

function save(){
  localStorage.setItem("todos", JSON.stringify(todos));
  render();
}

render();
