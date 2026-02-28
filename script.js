const jobs = [
  {title:"Frontend Developer", company:"Google", location:"Remote", desc:"HTML, CSS, JS"},
  {title:"Backend Developer", company:"Amazon", location:"Bangalore", desc:"Node.js, MongoDB"},
  {title:"UI Designer", company:"Microsoft", location:"Delhi", desc:"Figma, UX"},
  {title:"Data Analyst", company:"TCS", location:"Mumbai", desc:"Python, Excel"}
];

const jobList = document.getElementById("jobList");
const jobDetails = document.getElementById("jobDetails");
const searchInput = document.getElementById("searchInput");

function displayJobs(filter="") {
  jobList.innerHTML = "";
  jobs.filter(job =>
    job.title.toLowerCase().includes(filter.toLowerCase())
  ).forEach(job => {
    const div = document.createElement("div");
    div.className = "job";
    div.innerHTML = `<strong>${job.title}</strong><br>${job.company} - ${job.location}`;
    div.onclick = () => showDetails(job);
    jobList.appendChild(div);
  });
}

function showDetails(job){
  jobDetails.innerHTML = `
    <h2>${job.title}</h2>
    <p><b>Company:</b> ${job.company}</p>
    <p><b>Location:</b> ${job.location}</p>
    <p><b>Description:</b> ${job.desc}</p>
  `;
}

searchInput.addEventListener("input", e=>{
  displayJobs(e.target.value);
});

document.getElementById("applyForm").addEventListener("submit", function(e){
  e.preventDefault();
  alert("Application submitted successfully! Email notification sent.");
  this.reset();
});

displayJobs();