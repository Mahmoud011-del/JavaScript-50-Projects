function finalfunction() {
  let valueoftemp = document.getElementById("temp").value;
  let from = document.querySelector("#from").value;
  let to = document.querySelector("#to").value;
  let finalresult = document.querySelector("#final_result");
  let formula = document.querySelector("#formula");
  let finalequation = document.querySelector("#final_equation");
  let massageerror_1 = document.getElementById("choise_error_1");
  let massageerror_2 = document.getElementById("choise_error_2");
  const error = document.querySelector(".error");
  // fahrenheit    to    celsius
  if (from === "fahrenheit" && to === "celsius") {
    if (Number(valueoftemp) < -459.67) {
      error.style.display = "block";
      error.textContent =
        "Temperature can't be below absolute zero (-459.67 °F).";
      return;
    } else {
      error.style.display = "none";
      let C = (Number(valueoftemp) - 32) * (5 / 9);
      C = C.toFixed(2) + "°C";
      console.log("Temperature : " + valueoftemp);
      console.log("From :" + from);
      console.log("To :" + to);
      finalresult.textContent = C;
      formula.textContent = "Formula : C = (F − 32) × 5/9";
      finalequation.textContent = valueoftemp + "°F =" + C;
    }
  }
  // fahrenheit    to ===  kelvin
  if (from === "fahrenheit" && to === "kelvin") {
    if (Number(valueoftemp) < -459.67) {
      error.style.display = "block";
      error.textContent =
        "Temperature can't be below absolute zero (-459.67 °F).";
      return;
    } else {
      error.style.display = "none";
      let K = (Number(valueoftemp) - 32) * (5 / 9) + 273.15;
      K = K.toFixed(2) + " K";
      console.log("Temperature : " + valueoftemp);
      console.log("From :" + from);
      console.log("To :" + to);
      finalresult.textContent = K;
      formula.textContent = "Formula : K = (F − 32) × 5/9 + 273.15";
      finalequation.textContent = valueoftemp + "°F =" + K;
    }
  }
  // celsius    to    fahrenheit
  if (from === "celsius" && to === "fahrenheit") {
    if (Number(valueoftemp) < -273.15) {
      error.style.display = "block";
      error.textContent =
        "Temperature can't be below absolute zero (-273.15 ℃).";
      return;
    } else {
      error.style.display = "none";
      let F = Number(valueoftemp) * (9 / 5) + 32;
      F = F.toFixed(2) + "°F";
      console.log("Temperature : " + valueoftemp);
      console.log("From :" + from);
      console.log("To :" + to);
      finalresult.textContent = F;
      formula.textContent = "Formula : F = (C × 9/5) + 32";
      finalequation.textContent = valueoftemp + "°C =" + F;
    }
  }
  // celsius  to   kelvin
  if (from === "celsius" && to === "kelvin") {
    if (Number(valueoftemp) < -273.15) {
      error.style.display = "block";
      error.textContent =
        "Temperature can't be below absolute zero (-273.15 ℃).";
      return;
    } else {
      error.style.display = "none";
      let K = Number(valueoftemp) + 273.15;
      K = K.toFixed(2) + " K";
      console.log("Temperature : " + valueoftemp);
      console.log("From :" + from);
      console.log("To :" + to);
      finalresult.textContent = K;
      formula.textContent = "Formula : K = C + 273.15";
      finalequation.textContent = valueoftemp + " °C =" + K;
    }
  }
  //  kelvin  to  celsius
  if (from === "kelvin" && to === "celsius") {
    if (Number(valueoftemp) < 0) {
      error.style.display = "block";
      error.textContent = "Temperature can't be below absolute zero (0 K).";
      return;
    } else {
      error.style.display = "none";
      let C = Number(valueoftemp) - 273.15;
      C = C.toFixed(2) + "°C";
      console.log("Temperature : " + valueoftemp);
      console.log("From :" + from);
      console.log("To :" + to);
      finalresult.textContent = C;
      formula.textContent = "Formula : C = K − 273.15";
      finalequation.textContent = valueoftemp + " K =" + C;
    }
  }
  // kelvin  to    fahrenheit
  if (from === "kelvin" && to === "fahrenheit") {
    if (Number(valueoftemp) < 0) {
      error.style.display = "block";
      error.textContent = "Temperature can't be below absolute zero (0 K).";
      return;
    } else {
      error.style.display = "none";
      let F = ((Number(valueoftemp) - 273.15) * 9) / 5 + 32;
      F = F.toFixed(2) + "°F";
      console.log("Temperature : " + valueoftemp);
      console.log("From :" + from);
      console.log("To :" + to);
      finalresult.textContent = F;
      formula.textContent = "Formula : F = (K − 273.15) × 9/5 + 32 ";
      finalequation.textContent = valueoftemp + " K =" + F;
    }
  }

  if (from === "") {
    massageerror_1.textContent = "you must select";
    massageerror_1.style.display = "block";
  } else {
    massageerror_1.style.display = "none";
  }
  if (to === "") {
    massageerror_2.textContent = "you must select";
    massageerror_2.style.display = "block";
  } else {
    massageerror_2.style.display = "none";
  }

  if (from === to && from !== "") {
    massageerror_1.style.display = "block";
    massageerror_2.style.display = "block";
    massageerror_1.textContent =
      "Please select two different temperature units.";
    massageerror_2.textContent =
      "Please select two different temperature units.";
  }
}

let convert = document.getElementById("convert-click");
convert.addEventListener("click", finalfunction);
