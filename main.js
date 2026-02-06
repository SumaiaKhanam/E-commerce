// For Current Time
 function updateDateTime() {
    let now = new Date();
    let dateTimeString = now.toLocaleString(); // Local Formate Date & Time
    document.getElementById("current-datetime").innerHTML = dateTimeString;
}

// First Call and Per Second Update
updateDateTime();
setInterval(updateDateTime, 1000);