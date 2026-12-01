// Get today's date
document.getElementById("today").textContent =
    new Date().toDateString();


// Get the form
const classForm = document.getElementById("classForm");


// Get the schedule display area
const schedule = document.getElementById("schedule");


// Load saved classes
let classes = JSON.parse(
    localStorage.getItem("classes")
) || [];


// Display timetable
function displayClasses() {

    schedule.innerHTML = "";

    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    let hasClasses = false;

    days.forEach(function(day) {

        const dayClasses = classes.filter(function(item) {
            return item.day === day;
        });

        if (dayClasses.length === 0) {
            return;
        }

        hasClasses = true;

        const dayHeading = document.createElement("h2");
        dayHeading.textContent = day;

        schedule.appendChild(dayHeading);

        dayClasses.sort(function(a, b) {
            return a.startTime.localeCompare(b.startTime);
        });

        dayClasses.forEach(function(item) {

            const card = document.createElement("div");
            card.className = "class-card";

            const subject = document.createElement("h3");
            subject.textContent = item.subject;

            const details = document.createElement("p");
            details.textContent =
                item.startTime + " - " + item.endTime;

            const teacher = document.createElement("p");
            teacher.textContent =
                "Teacher: " + (item.teacher || "Not specified");

            const room = document.createElement("p");
            room.textContent =
                "Room: " + (item.room || "Not specified");

            card.appendChild(subject);
            card.appendChild(details);
            card.appendChild(teacher);
            card.appendChild(room);

            schedule.appendChild(card);
        });
    });

    if (!hasClasses) {
        schedule.textContent = "No classes added yet.";
    }
}


// Add a new class
classForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const newClass = {

        subject: document.getElementById("subject").value,

        teacher: document.getElementById("teacher").value,

        day: document.getElementById("day").value,

        startTime: document.getElementById("startTime").value,

        endTime: document.getElementById("endTime").value,

        room: document.getElementById("room").value

    };


    // Save class
    classes.push(newClass);


    // Save in phone browser storage
    localStorage.setItem(
        "classes",
        JSON.stringify(classes)
    );


    // Refresh timetable
    displayClasses();


    // Clear form
    classForm.reset();

});


// Show saved classes when app opens
displayClasses();