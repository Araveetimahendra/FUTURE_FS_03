// AOS animation
AOS.init({
  duration: 900,
  easing: 'ease-out-cubic',
  once: true
});

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("appointmentForm");

  const nameInput = document.getElementById("name");
  const phoneInput = document.getElementById("phone");
  const dateInput = document.getElementById("date");
  const problemInput = document.getElementById("problem");

  const nameError = document.getElementById("nameError");
  const phoneError = document.getElementById("phoneError");
  const dateError = document.getElementById("dateError");
  const problemError = document.getElementById("problemError");

  const successMsg = document.getElementById("successMsg");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Hide all errors first
    nameError.classList.add("d-none");
    phoneError.classList.add("d-none");
    dateError.classList.add("d-none");
    problemError.classList.add("d-none");
    successMsg.classList.add("d-none");

    let isValid = true;

    // NAME validation
    if (nameInput.value.trim() === "") {
      nameError.classList.remove("d-none");
      isValid = false;
    }

    // PHONE validation (10-digit Indian numbers)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phoneInput.value.trim())) {
      phoneError.classList.remove("d-none");
      isValid = false;
    }

    // DATE validation (must be future)
    const selectedDate = new Date(dateInput.value);
    const today = new Date();
    today.setHours(0,0,0,0);

    if (!dateInput.value || selectedDate <= today) {
      dateError.classList.remove("d-none");
      isValid = false;
    }

    // PROBLEM validation
    if (problemInput.value.trim() === "") {
      problemError.classList.remove("d-none");
      isValid = false;
    }

    // SUCCESS
    if (isValid) {
      successMsg.classList.remove("d-none");
      form.reset();

      // auto hide success after 5 sec
      setTimeout(() => {
        successMsg.classList.add("d-none");
      }, 5000);
    }
  });

});
