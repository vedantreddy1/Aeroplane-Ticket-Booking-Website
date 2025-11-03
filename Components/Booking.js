// let showData = async () => {
  let api = `http://localhost:3000/Bookings`;

  let res =await fetch(api, { method: "GET" });
  let data = await res.json();
  console.log(data);
let show =document.querySelector("#display")

  data.map((e)=>{
    show.innerHTML = `
    
    <tr>
    <td>${e.from}</td>
    <td>${e.to}</td>
    <td>${e.iata}</td>
    <td>${e.iata}</td>
    <td>${e.iata}</td>
    
    
    </tr>
    
    
    `;
  })
};

showData();
