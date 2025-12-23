// Form validation
document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        document.getElementById("message").innerText = "Please fill all fields";
    } else {
        document.getElementById("message").innerText = "Form submitted successfully";
    }
});

// To-do list function
function addTask() {
    let task = document.getElementById("task").value;

    if (task === "") return;

    let li = document.createElement("li");
    li.innerText = task;

    document.getElementById("taskList").appendChild(li);
    document.getElementById("task").value = "";
}
