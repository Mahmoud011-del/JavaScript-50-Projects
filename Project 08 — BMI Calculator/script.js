const weight = document.querySelector("#weight");
const height = document.querySelector("#height");
const calculate = document.querySelector(".calculate");
const reset = document.querySelector(".reset");
const displayresult = document.querySelector("#displayresult");
const state = document.querySelector(".state");
const range_weight = document.querySelector("#range_weight");
const range_height = document.querySelector("#range_height");
const Between_w = document.querySelector(".Between-w");
const Between_h = document.querySelector(".Between-h");
const output_1 = document.querySelector(".output_1");
const output_2 = document.querySelector(".output_2");
const explain = document.querySelector(".explain");

weight.addEventListener("change", validateInputs);

height.addEventListener("change", validateInputs);
function validateInputs() {
  range_weight.textContent = "";
  range_height.textContent = "";
  Between_w.textContent = "";
  Between_h.textContent = "";
  let isValid = true;
  if (weight.value === "" || Number(weight.value) === 0) {
    range_weight.textContent = "weight is required.";
    isValid = false;
    return false;
  }
  if (height.value === "" || Number(height.value) === 0) {
    range_height.textContent = "Height is required.";
    isValid = false;
    return false;
  }
  if (Number(height.value) > 250 || Number(height.value) < 20) {
    Between_h.textContent = "Between 20 and 250 cm";
    return false;
  }
  if (Number(weight.value) > 300 || Number(weight.value) < 20) {
    Between_w.textContent = "Between 20 and 300 kg";
    return false;
  }
  return true;
}
function defaulter() {
  range_weight.textContent = "";
  range_height.textContent = "";
  Between_w.textContent = "";
  Between_h.textContent = "";
  weight.value = "";
  height.value = "";
}
function calculatebim() {
  if (!validateInputs()) return;
  const newheight = height.value / 100;
  const final_result = (weight.value / (newheight * newheight)).toFixed(2);

  displayresult.textContent = Number(final_result);
  output_2.style.display = "flex";
  output_1.style.display = "none";
  range_weight.textContent = "";
  range_height.textContent = "";
  Between_w.textContent = "";
  Between_h.textContent = "";
  if (final_result < 18.5) {
    state.textContent = "Underweight";
    explain.textContent =
      "Your BMI is below the typical healthy range. Focus on balanced nutrition and consider seeking personalized healthcare guidance.";
  } else if (final_result < 25) {
    state.textContent = "Normal weight";
    explain.textContent =
      "Your BMI is within the typical healthy range. Keep maintaining balanced nutrition and regular physical activity.";
  } else if (final_result < 30) {
    state.textContent = "Overweight";
    descriptexplain.textContent =
      "Your BMI is above the typical healthy range. Small, sustainable changes to your eating habits and physical activity can support your health.";
  } else {
    state.textContent = "Obesity";
    descriptexplain.textContent =
      "Your BMI is considerably above the typical healthy range. Consider discussing your health goals with a healthcare professional.";
  }
}
calculate.addEventListener("click", calculatebim);
function resetbim() {
  output_2.style.display = "none";
  output_1.style.display = "flex";
  displayresult.textContent = "";
  defaulter();
}
reset.addEventListener("click", resetbim);
//
