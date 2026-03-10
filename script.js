fetch("https://api.github.com/users/Toufic01/repos")
.then(res => res.json())
.then(data => {

const container = document.getElementById("repo-container");

data.slice(0,6).forEach(repo=>{
const div = document.createElement("div");

div.innerHTML = `
<h3>${repo.name}</h3>
<p>${repo.description || "Project repository"}</p>
<a href="${repo.html_url}" target="_blank">View Code</a>
`;

container.appendChild(div);
});
});