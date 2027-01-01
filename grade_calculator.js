const inputGradeMarks = document.getElementById("inputGrade");
const marksCalculate = document.getElementById("calculator");
const marksReset = document.getElementById("reset");
const errorMessageShow = document.getElementById("errorMessage");
const showResult = document.getElementById("result");

const errorClass = "border-red-500";

function resetErrorStyles() {
  inputGradeMarks.classList.remove(errorClass);
  inputGradeMarks.setAttribute("aria-invalid", "false");
  errorMessageShow.classList.add("hidden");
  errorMessageShow.textContent = "";
}

function showValidationError(message) {
  inputGradeMarks.classList.add(errorClass);
  inputGradeMarks.setAttribute("aria-invalid", "true");
  errorMessageShow.textContent = message;
  errorMessageShow.classList.remove("hidden");
}

function isValidInput() {
  resetErrorStyles();

  if (inputGradeMarks.value.trim() === "") {
    showValidationError("Please enter your marks.");
    return false;
  }

  const score = inputGradeMarks.valueAsNumber;

  if (!Number.isFinite(score)) {
    showValidationError("Please enter a valid number.");
    return false;
  }

  if (score < 0 || score > 100) {
    showValidationError("Please enter a mark between 0 and 100.");
    return false;
  }

  return true;
}

// Keep the original grade bands while making every boundary inclusive
// and ensuring all valid marks from 0 through 100 receive a grade.
function calculateGrade(score) {
  if (score < 33) return "F";
  if (score < 40) return "D";
  if (score < 50) return "C";
  if (score < 60) return "B";
  if (score < 70) return "A-";
  if (score < 80) return "A";
  return "A+";
}

marksCalculate.addEventListener("click", function () {
  if (!isValidInput()) {
    showResult.textContent = "";
    return;
  }

  const score = inputGradeMarks.valueAsNumber;
  showResult.textContent = calculateGrade(score);
});

inputGradeMarks.addEventListener("input", function () {
  resetErrorStyles();
  showResult.textContent = "";
});

marksReset.addEventListener("click", function () {
  inputGradeMarks.value = "";
  showResult.textContent = "";
  resetErrorStyles();
});
