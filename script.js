let tasks = [];
let nextId = 1;
let timeline = [];

const form = document.getElementById("processForm");
const arrivalInput = document.getElementById("arrival");
const burstInput = document.getElementById("burst");
const priorityInput = document.getElementById("priority");

const ganttBox = document.getElementById("ganttContainer");
const tableBody = document.querySelector("#resultTable tbody");
document.getElementById("runBtn").addEventListener("click", runScheduler);
document.getElementById("clearBtn").addEventListener("click", clearAll);
document.getElementById("stopBtn").addEventListener("click", stopScheduler);
document.getElementById("demoBtn").addEventListener("click", loadDemoTasks);
document.getElementById("themeToggle").addEventListener("click", toggleTheme);






function renderList() {
  const list = document.getElementById("processList");

  if (tasks.length === 0) {
    list.innerHTML = `
      <div style="padding:15px; text-align:center; color:var(--text-muted)">
        No tasks added yet.
      </div>`;
    return;
  }

  list.innerHTML = "";

  tasks.forEach(t => {
    const div = document.createElement("div");
    div.className = "process-item";
    div.innerHTML = `
      <span><b>T${t.id}</b> | Arr: ${t.arrival} | CPU: ${t.cpu} | Prio: ${t.priority}</span>
    `;
    list.appendChild(div);
  });
}


form.addEventListener("submit", e => {
  e.preventDefault();

  tasks.push({
    id: nextId++,
   arrival: +arrivalInput.value,
   cpu: +burstInput.value,
   priority: +priorityInput.value

  });

  renderList();

 arrivalInput.value = 0;
burstInput.value = 1;
priorityInput.value = 0;

});


function energyAwareSchedule() {
  let time = 0;
  let history = [];

  let battery = +document.getElementById("battery").value;
  let thermal = +document.getElementById("thermal").value;

  let pending = [...tasks];      // all tasks
  let ready = [];                // arrived tasks

  while (pending.length > 0 || ready.length > 0) {

    // move arrived tasks to ready queue
    pending = pending.filter(t => {
      if (t.arrival <= time) {
        ready.push(t);
        return false;
      }
      return true;
    });

    if (ready.length === 0) {
      time++;
      continue;
    }

    // energy-aware sort
    ready.sort((a, b) =>
      (a.priority * (100 - battery) + thermal * a.cpu) -
      (b.priority * (100 - battery) + thermal * b.cpu)
    );

    let t = ready.shift();
    history.push({ id: t.id, start: time, end: time + t.cpu });
    time += t.cpu;
  }

  return history;
}


function runScheduler() {
  document.getElementById("runBtn").disabled = true;
  document.getElementById("stopBtn").disabled = false;

  timeline = energyAwareSchedule();
  renderGantt();
  calculateMetrics();
}

function renderGantt() {
  ganttBox.innerHTML = "";
  const total = timeline[timeline.length-1].end;
  timeline.forEach(b => {
    const d = document.createElement("div");
    d.className = "gantt-block process";
    d.style.width = ((b.end-b.start)/total*100)+"%";
    d.textContent = "T"+b.id;
    ganttBox.appendChild(d);
  });
}

function calculateMetrics() {
  let totalWaiting = 0;
  let totalEnergy = 0;

  tableBody.innerHTML = "";

  timeline.forEach(block => {
    const task = tasks.find(t => t.id === block.id);

    const start = block.start;
    const finish = block.end;
    const waiting = start - task.arrival;
    const energy = (finish - start) * 2;

    totalWaiting += waiting;
    totalEnergy += energy;

    tableBody.innerHTML += `
      <tr>
        <td>T${task.id}</td>
        <td>${task.arrival}</td>
        <td>${task.cpu}</td>
        <td>${task.priority}</td>
        <td>${start}</td>
        <td>${finish}</td>
        <td>${waiting}</td>
        <td>${energy}</td>
      </tr>
    `;
  });

  const avgWait = (totalWaiting / tasks.length).toFixed(2);

  document.getElementById("avgWait").textContent = avgWait;
  document.getElementById("energyUsed").textContent = totalEnergy + " units";
  document.getElementById("efficiency").textContent = "Optimized";
}

function clearAll() {
  tasks = [];
  timeline = [];
  nextId = 1;

  renderList();

  ganttBox.innerHTML = `
    <div style="width:100%; display:flex; justify-content:center; color:var(--text-muted)">
      Run simulation to view energy-aware execution
    </div>
  `;

  tableBody.innerHTML = `
    <tr>
      <td colspan="8" style="text-align:center; color:var(--text-muted)">
        No results
      </td>
    </tr>
  `;

  document.getElementById("avgWait").textContent = "-";
  document.getElementById("energyUsed").textContent = "-";
  document.getElementById("efficiency").textContent = "-";
}

function stopScheduler() {
  document.getElementById("runBtn").disabled = false;
  document.getElementById("stopBtn").disabled = true;
}

function loadDemoTasks() {
  tasks = [
    { id: 1, arrival: 0, cpu: 6, priority: 4 },
    { id: 2, arrival: 1, cpu: 2, priority: 0 },
    { id: 3, arrival: 2, cpu: 4, priority: 2 }
  ];

  nextId = 4;
  timeline = [];

  renderList();

  ganttBox.innerHTML = `
    <div style="width:100%; display:flex; justify-content:center; color:var(--text-muted)">
      Demo tasks loaded. Click Run Scheduler.
    </div>
  `;

  tableBody.innerHTML = `
    <tr>
      <td colspan="8" style="text-align:center; color:var(--text-muted)">
        No results
      </td>
    </tr>
  `;

  document.getElementById("avgWait").textContent = "-";
  document.getElementById("energyUsed").textContent = "-";
  document.getElementById("efficiency").textContent = "-";
}

function toggleTheme() {
  document.body.classList.toggle("light");

  const icon = document.getElementById("themeIcon");
  icon.textContent = document.body.classList.contains("light") ? "🌙" : "🌞";
}

