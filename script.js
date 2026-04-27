const form = document.getElementById("signupForm");

window.addEventListener("load", function () {
  form.reset();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const inputs = form.querySelectorAll("input");

  inputs.forEach((input) => {
    const parentContainer = input.parentElement;

    if (input.value.trim() === "") {
      setError(input);
    } else if (input.id === "email") {
      if (!validateEmail(input.value)) {
        setError(input);
      } else {
        removeError(input);
      }
    } else {
      removeError(input);
    }
  });
});

function setError(input) {
  const parentContainer = input.parentElement;
  parentContainer.classList.add("error");
}

function removeError(input) {
  const parentContainer = input.parentElement;
  parentContainer.classList.remove("error");
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}
