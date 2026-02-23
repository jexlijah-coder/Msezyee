function saveData() {
  localStorage.setItem("msezyeData", "Saved Offline Successfully!");
  document.getElementById("output").innerText =
    localStorage.getItem("msezyeData");
}