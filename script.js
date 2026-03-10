*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Poppins;
}

body{
background:white;
color:#111;
}


/* NAV */

nav{
display:flex;
justify-content:space-between;
padding:25px 10%;
background:white;
box-shadow:0 3px 10px rgba(0,0,0,0.05);
}

nav ul{
display:flex;
gap:30px;
list-style:none;
}

nav a{
text-decoration:none;
color:#333;
font-weight:500;
}


/* HERO */

.hero{
display:flex;
align-items:center;
justify-content:space-between;
padding:100px 10%;
}

.hero h1{
font-size:48px;
}

.hero h2{
color:#2563eb;
margin:10px 0;
}

.hero p{
max-width:450px;
margin-top:10px;
}

.buttons{
margin-top:25px;
display:flex;
gap:15px;
}


/* BUTTONS */

.btn{
padding:12px 25px;
background:linear-gradient(135deg,#2563eb,#1d4ed8);
color:white;
border-radius:30px;
text-decoration:none;
font-weight:500;
}

.btn-outline{
padding:10px 22px;
border:2px solid #2563eb;
border-radius:30px;
color:#2563eb;
text-decoration:none;
}


/* PROFILE IMAGE */

.profile{

width:250px;
height:250px;

border-radius:50%;

object-fit:cover;

border:6px solid #2563eb;

box-shadow:0 10px 30px rgba(0,0,0,0.15);

}


/* SECTIONS */

section{
padding:80px 10%;
}

h2{
font-size:32px;
margin-bottom:20px;
}


/* SKILLS */

.skill-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
gap:20px;
}

.card{
background:#f4f7ff;
padding:20px;
border-radius:10px;
text-align:center;
font-weight:500;
}


/* PROJECTS */

.project-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
gap:25px;
}

.project-card{
background:white;
padding:25px;
border-radius:12px;
box-shadow:0 10px 20px rgba(0,0,0,0.05);
}


/* FOOTER */

footer{
text-align:center;
padding:30px;
background:#f7f7f7;
}