// Attendance Chart (Weekly Trend - Dummy Data)
document.addEventListener("DOMContentLoaded",()=>{
    if(document.getElementById("attendanceChart")){
      const ctx=document.getElementById("attendanceChart").getContext("2d");
      new Chart(ctx,{
        type:"line",
        data:{
          labels:["Mon","Tue","Wed","Thu","Fri","Sat"],
          datasets:[{
            label:"Attendance %",
            data:[88,92,85,90,94,91],
            borderColor:"#ffe57f",
            backgroundColor:"rgba(255,229,127,0.3)",
            fill:true,
            tension:0.3,
            borderWidth:3
          }]
        },
        options:{
          responsive:true,
          plugins:{legend:{labels:{color:"#fff"}}},
          scales:{
            x:{ticks:{color:"#fff"}},
            y:{ticks:{color:"#fff"}}
          }
        }
      });
    }
  });
  