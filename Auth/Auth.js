let checkLogin = () => {
  let Email = localStorage.getItem("Email");
  let Password = localStorage.getItem("Password");
  // let Name = localStorage.getItem("Name");
  if (!Email) {
    location.href = "/Auth/Login.html";
  }
};

let checkSignUp = () => {
  let Email = localStorage.getItem("Email");
  let Password = localStorage.getItem("Password");
  let Name = localStorage.getItem("Name");
  if (!Name) {
    location.href = "SignUp.html";
  }
};

let Signup = async () => {
  let Name = document.querySelector("#name").value.trim();
  let Email = document.querySelector("#email").value.trim();
  let Phone = document.querySelector("#phone").value.trim();
  let Password = document.querySelector("#pass").value.trim();
  let Cpass = document.querySelector("#cpass").value.trim();
  let ErrMsg = document.querySelector("#error");

  if (Name == "") {
    ErrMsg.innerHTML = "Please Enter your Name";
    return false;
  } else if (!Name.match(/^[A-Za-z]/)) {
    ErrMsg.innerHTML = "Name should start with a letter";
    return false;
  } else if (Email == "") {
    ErrMsg.innerHTML = "Please Enter your Email";
    return false;
  } else if (!(Email.includes("@") && Email.includes(".com"))) {
    ErrMsg.innerHTML = "Please Enter Correct Email";
    return false;
  } else if (Phone == "" && Phone == null) {
    ErrMsg.innerHTML = "Please Enter your Phone";
    return false;
  } else if (Phone.length !== 10) {
    ErrMsg.innerHTML = "Phone number must be 10 digits";
    return false;
  } else if (isNaN(Phone)) {
    ErrMsg.innerHTML = "Phone number must be 10 digits";
    return false;
  } else if (Password == "") {
    ErrMsg.innerHTML = "Please Enter your Password";
    return false;
  } else if (
    !Password.match(/[A-Za-z]/) ||
    !Password.match(/[0-9]/) ||
    !Password.match(/[\@#$%^&*!?}{]/) ||
    Password.length < 10
  ) {
    ErrMsg.innerHTML = `Password Length must be 10 atleast <br> 
    1 numeric value is neccesary in password <br>
    1 special character is neccesary in password 
    `;
    return false;
  } else if (Cpass == "" || Cpass !== Password) {
    ErrMsg.innerHTML = "Enter correct Confirmed Password";
    document.querySelector("#Cpass").value = "";
    return false;
  }

  localStorage.setItem("Name", Name);
  localStorage.setItem("PNumber", Phone);
  localStorage.setItem("Email", Email);
  localStorage.setItem("Password", Password);
  localStorage.setItem("Cpass", Cpass);

  let api = `http://localhost:4000/Signup`;
  let res = await fetch(api);
  let data = await res.json();
  let existEmail = data.find((e) => e.Email === Email);
  let newDate = new Date();

  if (!existEmail) {
    console.log(existEmail);
    fetch(api, {
      method: "POST",

      headers: { "Content-type": "application/json" },
      body: JSON.stringify({
        Name: Name,
        Email: Email,
        Phone: Phone,
        Password: Password,
        Cpass: Cpass,
        date: newDate,
      }),
    });

    location.href = "Login.html";
    return false;
  } else {
    Swal.fire({
      title: "Email Already Present",
      text: "Please go to Login page",
      icon: "warning",
      timer: 2000,
      showConfirmButton: false,
    });
    return false;
  }
};
let Login = async () => {
  let Email = localStorage.getItem("Email");
  let Password = localStorage.getItem("Password");

  let loginEmail = document.querySelector("#loginEmail").value.trim();
  let loginPass = document.querySelector("#loginPass").value.trim();
  let Error = document.querySelector(".error");
  let api = `http://localhost:4000/Login`;
  let api2 = `http://localhost:4000/Signup`;
  let res = await fetch(api2);
  let data = await res.json();
  let EmailPassList = data.find(
    (e) => e.Email === loginEmail && e.Password === loginPass
  );

  // if(loginEmail == "" && !loginEmail.includes("@") && !loginEmail.includes(".com")){
  //   Error.innerHTML =" Type the correct email"
  //   return false
  // }
  if (!EmailPassList) {
    Swal.fire({
      title: "Try Again",
      text: "Incorrect Credentials...",
      icon: "warning",
      timer: 2000,
      showConfirmButton: false,
    });
    return false;
  } else if (EmailPassList) {
    Swal.fire({
      title: "Successfully Logged In",
      text: "Redirecting you to Home...",
      icon: "success",
      //  timer: 2000,
      showConfirmButton: false,
    });
    localStorage.setItem("userId", EmailPassList.id);
    localStorage.setItem("Email", loginEmail);
    localStorage.setItem("Password", loginPass);
    let userId = EmailPassList.id;
    let date = new Date();

    let response = fetch(api, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({
        Email: loginEmail,
        Password: loginPass,
        userId,
        date: date,
      }),
    });
   


    location.href = "../Components/Home.html";

    return false;
  }
  return false;
};

let search = async () => {
  // let api = `https://raw.githubusercontent.com/mwgg/Airports/master/airports.json`;
  let api = `http://localhost:3000/Flights`;

  let res = await fetch(api, { method: "GET" });
  let data = await res.json();
  console.log(data);

  let From = document.querySelector("#from");
  let To = document.querySelector("#to");

  data.map((e) => {
    From.innerHTML += `<option value="${e.city}">${e.city}, ${e.country} (${e.iata})</option>`;
    To.innerHTML += `<option value="${e.city}">${e.city}, ${e.country} (${e.iata})</option>`;
  });

  // let show = document.querySelector("#para");
  // let tabledata = data.map((e) => {
  //   console.log(e.name);
  //   From.innerHTML += `<option value =${e.iata}>${e.city},${e.country}&nbsp ${e.iata}

  //      </option>`;

  //   To.innerHTML += `<option value =${e.iata}>${e.city},${e.country}&nbsp ${e.iata}

  //      </option>`;

  // });
};
search();

// let searchPost = () => {
//   let FromDest = document.querySelector("#from").value;
//   let ToDest = document.querySelector("#to").value;

//   let DeptDate = document.querySelector("#depDate").value;
//   let ArrivalDate = document.querySelector("#retDate").value;
//   let PassengerNum = document.querySelector("#passengerNum").value;

//   let api2 = `http://localhost:4002/Bookings`;
//   fetch(api2, {
//     method: "POST",
//     headers: {
//       "Content-type": "application/json",
//     },
//     body: JSON.stringify({
//       FlightFrom: FromDest,
//       FlightTo: ToDest,
//       DepartureDate: DeptDate,
//       ArrivalDate: ArrivalDate,
//       PassengerNumber: PassengerNum,
//     }),
//   });
//   return false
// };
let flights = [];
let routes = [];
let showData = async () => {
  let api = `http://localhost:3000/Bookings`;

  let res = await fetch(api, { method: "GET" });
  let data = await res.json();
  console.log(data);
  let show = document.querySelector("#display");

  data.map((e) => {
    show.innerHTML += `
   
    <tr>
    <td>${e.FlightFrom}</td>
    <td>${e.FlightTo}</td>
    <td>${e.DepartureDate}</td>
    <td>${e.ArrivalDate}</td>
    <td>${e.PassengerNumber}</td>
     <td>${e.Price * e.PassengerNumber}</td>
    
    
  
    </tr>
    
    
    `;
    let Email = localStorage.getItem("Email");
    let Password = localStorage.getItem("Password");
    let userId = localStorage.getItem("userId");
    if(!Email && !userId){
      location.href = "/Auth/Login.html"
    }

  });
};

let showSearchData = async () => {
  let api = `http://localhost:3000/routes`;

  let fromValue = document.querySelector("#from").value;
  let toValue = document.querySelector("#to").value;
  let show = document.querySelector("#Display2");

  let res2 = await fetch(api, { method: "GET" });
  let data = await res2.json();
  let selectedRoute = data.find(
    (e) => e.from === fromValue && e.to === toValue
  );
  if (selectedRoute) {
    console.log(
      `Price: ₹${selectedRoute.price}, Distance: ${selectedRoute.distance} km`
    );

    let totalPrice =
      selectedRoute.price * document.querySelector("#passengerNum").value;
    let departureDate = document.querySelector("#depDate").value;
    if (selectedRoute.Nationality !== "Domestic") {
      let d = new Date(departureDate);
      d.setDate(d.getDate() + 2);
      let arrivalDate = d.toISOString().split("T")[0];
      console.log(arrivalDate);

      if (
        !(
          departureDate == "" ||
          (departureDate == undefined && arrivalDate == undefined) ||
          arrivalDate == ""
        )
      ) {
        // data.map((e) => {
        show.innerHTML = `
   
    <tr>
    <td>${selectedRoute.from}</td>
    <td>${departureDate}</td>
    <td>${selectedRoute.departureTime}</td>
    
    
    <td>${selectedRoute.to}</td>
    <td>${arrivalDate}</td>
    <td>${selectedRoute.arrivalTime}</td>
    
    <td>${totalPrice}</td>
    <td>${selectedRoute.distance}</td>

    <td><button onclick="return BookingFlight()">Book</button></td>
    
    
  
    </tr>
    
    
    `;
      } else {
        show.innerHTML = "Please fill all the field";
      }
    } else if (selectedRoute.Nationality == "Domestic") {
      if (!(departureDate == "" || departureDate == undefined)) {
        // data.map((e) => {
        show.innerHTML = `
   
    <tr>
    <td>${selectedRoute.from}</td>
    <td>${departureDate}</td>
    <td>${selectedRoute.departureTime}</td>
    
    
    <td>${selectedRoute.to}</td>
    <td>${departureDate}</td>
    <td>${selectedRoute.arrivalTime}</td>
    
    <td>${totalPrice}</td>
    <td>${selectedRoute.distance}</td>

    <td><button onclick="return BookingFlight()">Book</button></td>
    
    
  
    </tr>
    
    
    `;
      } else {
        show.innerHTML = "Please fill all the field";
      }
    }
  } else {
    show.innerHTML = `NO FLIGHTS`;
  }
};

// showData();
let BookingFlight = async () => {
  let api = `http://localhost:3000/routes`;

  let fromValue = document.querySelector("#from").value;
  let toValue = document.querySelector("#to").value;
  let dueDate = document.querySelector("#depDate").value;
  let ArDate = document.querySelector("#depDate").value;
  let passengerNum = document.querySelector("#passengerNum").value;

  let show = document.querySelector("#Display2");

  let res2 = await fetch(api, { method: "GET" });
  let data = await res2.json();
  let selectedRoute = data.find(
    (e) => e.from === fromValue && e.to === toValue
  );
  if (selectedRoute) {
    console.log(
      `Price: ₹${selectedRoute.price}, Distance: ${selectedRoute.distance} km`
    );
    let api2 = `http://localhost:3000/Bookings`;
    fetch(api2, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        FlightFrom: selectedRoute.from,
        FlightTo: selectedRoute.to,
        DepartureDate: dueDate,
        DepartureTime: selectedRoute.departureTime,
        ArrivalDate: selectedRoute.arrivalDate,
        ArrivalTime: selectedRoute.arrivalTime,
        PassengerNumber: passengerNum,
        Price: selectedRoute.price,
        Distance: selectedRoute.distance,
      }),
    });

    return false;
  } else {
    return "...Loading";
  }
};

let Logout = async () => {
  try {
    let userId = localStorage.getItem("userId");
    console.log("ID" + userId);
    if (!userId) {
      alert("No user logged in!");
      return;
    }

    // Keep id as string (don’t use parseInt if alphanumeric like '12b3')

    // GET METHOD
    let res = await fetch("http://localhost:4000/Login");
    let data = await res.json();
    let realUserID = data.find((u) => u.userId == userId);
    if (!realUserID) {
      alert("No active session found for this user!");
      return;
    }
    let actualId = realUserID.id;

    // DELETE METHOD

    let api = `http://localhost:4000/Login/${actualId}`;
    console.log("Logging out user ID:", actualId);

    let response = await fetch(api, { method: "DELETE" });

    if (response.ok) {
      localStorage.removeItem("userId");
      localStorage.removeItem("Email");
      localStorage.removeItem("Password");

      alert("Logout successful!");
      // window.location.href = "../Pages/Login.html"; // Optional: redirect after logout
    } else {
      alert("Logout failed! Please try again.");
    }
  } catch (e) {
    console.error("Error during logout:", e);
    alert("Something went wrong. Please try again later.");
  }
};
