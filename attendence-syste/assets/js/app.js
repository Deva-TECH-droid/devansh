// Simple Login (Demo)
function loginUser(e){
    e.preventDefault();
    let user=document.getElementById("username").value;
    let pass=document.getElementById("password").value;
  
    if(user==="teacher" && pass==="1234"){
      localStorage.setItem("loggedIn",true);
      window.location.href="dashboard.html";
    }else{
      alert("Invalid credentials! Try Username: teacher, Password: 1234");
    }
  }
  
  // Logout
  function logout(){
    localStorage.removeItem("loggedIn");
    window.location.href="index.html";
  }
  
  // Attendance Data (Local Demo)
  let attendance=JSON.parse(localStorage.getItem("attendance"))||[];
  
  function markAttendance(){
    let id=document.getElementById("studentId").value.trim();
    let name=document.getElementById("studentName").value.trim();
    let status=document.getElementById("status");
  
    if(id && name){
      let record={id,name,time:new Date().toLocaleTimeString()};
      attendance.push(record);
      localStorage.setItem("attendance",JSON.stringify(attendance));
      status.innerHTML=`✅ Attendance marked for ${name}`;
      status.style.color="#90ee90";
  
      updateDashboard();
    }else{
      status.innerHTML="⚠️ Please enter both ID and Name.";
      status.style.color="orange";
    }
  }
  
  // Update Dashboard Counts
  function updateDashboard(){
    let presentCount=attendance.length;
    document.getElementById("presentCount")?.innerText=presentCount;
    let percent=Math.round((presentCount/120)*100);
    document.getElementById("presentPercent")?.innerText=percent+"%";
  }
  window.onload=updateDashboard;
  