
function sendWhatsApp() {
  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var service = document.getElementById("service").value;
  var date = document.getElementById("date").value;
  var message = document.getElementById("message").value;

  var text =
    "Hello Dr. Ola,\n\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Service: " + service + "\n" +
    "Preferred Date: " + date + "\n" +
    "Notes: " + message;

  var url =
    "https://wa.me/963956207077?text=" + encodeURIComponent(text);

  window.open(url, "_blank");
}
