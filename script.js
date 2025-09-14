console.log("Welcome to PMU Schedule Maker Website");
console.log("This website is created by:");
console.log("Hussain Alhumaidi 202200120");
console.log("Hassan Al Nemer 202101011");
console.log("Haider Al Laith 202002320");
console.log("Faris Alghanim 202300935");
console.log("Yaseen Waqar 202300623");

window.onload = function () {
    if (!sessionStorage.getItem("greeted")) {
    let time = new Date().getHours();
    let greeting = time < 12 ? "Good Morning" : time < 18 ? "Good Afternoon" : "Good Evening";
    alert(greeting);
    sessionStorage.setItem("greeted", true);
    }

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        let toggleButton = document.getElementById("toggle-dark-mode");
        if (toggleButton) toggleButton.textContent = "Light Mode";
    }
};

document.addEventListener("DOMContentLoaded", function () {
    let toggleButton = document.getElementById("toggle-dark-mode");
    if (toggleButton) {
        toggleButton.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            let mode = document.body.classList.contains("dark-mode") ? "dark" : "light";
            localStorage.setItem("theme", mode);
            this.textContent = mode === "dark" ? "Light Mode" : "Dark Mode";
        });
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("schedule-form");
    const tableBody = document.getElementById("schedule-view");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            saveCourse();
        });
    }

    if (tableBody) {
        displaySchedule();
    }
});

function saveCourse() {
    let courseName = document.getElementById("course-name").value.trim();
    let classDays = document.getElementById("class-days").value;
    let classLocation = document.getElementById("class-location").value.trim();
    let classTime = document.getElementById("class-time").value;

    if (!courseName || !classDays || !classLocation || !classTime) {
        alert("Please fill all fields");
        return;
    }

    let courses = JSON.parse(localStorage.getItem("schedule")) || [];
    courses.push({ courseName, classDays, classLocation, classTime });
    localStorage.setItem("schedule", JSON.stringify(courses));

    alert("Course added successfully");
    document.getElementById("schedule-form").reset();

    if (document.getElementById("schedule-view")) {
        displaySchedule();
    }
}

function displaySchedule() {
    let courses = JSON.parse(localStorage.getItem("schedule")) || [];
    let tableBody = document.getElementById("schedule-view");

    if (!tableBody) return;

    tableBody.innerHTML = "";

    courses.forEach((course, index) => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${course.courseName}</td>
            <td>${course.classDays}</td>
            <td>${course.classLocation}</td>
            <td>${course.classTime}</td>
            <td><button onclick="deleteCourse(${index})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });
}

function deleteCourse(index) {
    let courses = JSON.parse(localStorage.getItem("schedule")) || [];
    courses.splice(index, 1);
    localStorage.setItem("schedule", JSON.stringify(courses));
    displaySchedule();
}

document.addEventListener("DOMContentLoaded", function () {
    const noteForm = document.getElementById("note-form");
    const notesContainer = document.getElementById("notes-container");
  
    if (noteForm && notesContainer) {
      noteForm.addEventListener("submit", function (e) {
        e.preventDefault();
        saveNote();
      });
  
      displayNotes();
    }
  });
  
  function saveNote() {
    let title = document.getElementById("note-title").value.trim();
    let content = document.getElementById("note-content").value.trim();
  
    if (!title || !content) {
      alert("Please fill in both the title and content.");
      return;
    }
  
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.push({ title, content });
    localStorage.setItem("notes", JSON.stringify(notes));
  
    alert("Note added!");
    document.getElementById("note-form").reset();
    displayNotes();
  }
  
  function displayNotes() {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    const container = document.getElementById("notes-container");
  
    container.innerHTML = "";
  
    notes.forEach((note, index) => {
      let noteDiv = document.createElement("div");
      noteDiv.className = "note";
      noteDiv.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.content}</p>
        <button onclick="deleteNote(${index})">Delete</button>
      `;
      container.appendChild(noteDiv);
    });
  }
  
  function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
  }
  
  document.getElementById("export-pdf").addEventListener("click", function () {
    const element = document.getElementById("pdf-content");
    html2pdf()
      .from(element)
      .set({
        margin: 1,
        filename: "schedule.pdf",
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 5 },
        jsPDF: { unit: "in", format: "a3", orientation: "portrait" },
      })
      .toPdf()
      .save("schedule.pdf")
      .then(() => {
        alert("PDF exported successfully!");
      })
      .catch((error) => {
        console.error("Error exporting PDF:", error);
      });
  });
  