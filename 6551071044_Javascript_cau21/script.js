$(document).ready(function () {

  // Add new task
  $("#addBtn").click(function () {
    const text = $("#newItem").val().trim();
    if (text === "") {
      alert("Please enter a task!");
      return;
    }

    // Create new list item
    const newTask = $(
      `<li>${text} <button class="deleteBtn">X</button></li>`
    );

    // Add it to the list
    $("#todoList").append(newTask);

    // Clear input field
    $("#newItem").val("");
  });

  // Mark as completed when clicked
  $("#todoList").on("click", "li", function () {
    $(this).toggleClass("completed");
  });

  // Delete a task when "X" is clicked
  $("#todoList").on("click", ".deleteBtn", function (event) {
    event.stopPropagation(); // prevent also marking as completed
    $(this).parent().remove();
  });
});
