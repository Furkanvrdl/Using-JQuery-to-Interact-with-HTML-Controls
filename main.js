$(function () {
    // 1. Greet user on login
    $("#loginBtn").click(function () {
      let user = $("#username").val();
      let pass = $("#password").val();
  
      if (user === "admin" && pass === "1234") {
        $("#greeting").text("Hello " + user).show();
        $("#errorMsg").hide();
      } else {
        $("#errorMsg").text("Invalid username or password").show();
        $("#username, #password").val(""); // clear fields
        $("#greeting").hide();
      }
    });
  
    // 2. Ticket type dynamic fields
    $("#ticketType").change(function () {
      $(".ticketFields").hide();
      let selected = $(this).val();
      if (selected) {
        $("#" + selected + "Fields").show();
      }
    });
  
    // 3. Extra Example: Count tickets
    let count = 0;
    $("#addTicketBtn").click(function () {
      count++;
      $("#ticketList").append("<li>New Ticket #" + count + "</li>");
      $("#ticketCount").text(count);
    });
  });
  