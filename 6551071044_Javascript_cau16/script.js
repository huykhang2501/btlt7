$(document).ready(function () {

  // Hàm kiểm tra định dạng email
  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  // Khi nhấn "Add Row"
  $("#addRow").click(function () {
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const birthdate = $("#birthdate").val();

    // Kiểm tra dữ liệu nhập
    if (name === "" || email === "" || birthdate === "") {
      alert("Please fill in all fields!");
      return;
    }

    if (!isValidEmail(email)) {
      alert("Invalid email format!");
      return;
    }

    // Thêm hàng mới vào bảng
    const newRow = `
      <tr>
        <td><input type="checkbox" class="selectRow"></td>
        <td>${name}</td>
        <td>${email}</td>
        <td>${birthdate}</td>
      </tr>
    `;
    $("#userTable tbody").append(newRow);

    // Xóa nội dung ô input sau khi thêm
    $("#name").val("");
    $("#email").val("");
    $("#birthdate").val("");
  });

  // Khi nhấn "Delete Row"
  $("#deleteRow").click(function () {
    $("#userTable tbody")
      .find("input.selectRow:checked")
      .each(function () {
        $(this).closest("tr").remove();
      });
  });

});
