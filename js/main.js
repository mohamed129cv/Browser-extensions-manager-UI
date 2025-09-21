let extensions = JSON.parse(localStorage.getItem("extensions")) || [];
let extensionsRow = document.getElementsByClassName("extensions")[0];
let navLinks = document.querySelectorAll(".nav ul li");
let sunIcon = document.getElementById("sun");
let moonIcon = document.getElementById("moon");

if (localStorage.getItem("theme") == "ligth-mode") {
  enableLightMode();
} else {
  enableDarkMode();
}
function enableLightMode() {
  document.body.classList.remove("darkMode");
  moonIcon.classList.remove("icon-hidden");
  moonIcon.classList.add("icon-show");
  sunIcon.classList.remove("icon-show");
  sunIcon.classList.add("icon-hidden");
  localStorage.setItem("theme", "ligth-mode");
  setTimeout(() => {
    sunIcon.style.display = "none";
    moonIcon.style.display = "block";
  }, 350);
}
function enableDarkMode() {
  document.body.classList.add("darkMode");
  sunIcon.classList.remove("icon-hidden");
  sunIcon.classList.add("icon-show");
  moonIcon.classList.remove("icon-show");
  moonIcon.classList.add("icon-hidden");
  localStorage.setItem("theme", "darck-mode");
  setTimeout(() => {
    moonIcon.style.display = "none";
    sunIcon.style.display = "block";
  }, 350);
}
moonIcon.addEventListener("click", enableDarkMode);
sunIcon.addEventListener("click", enableLightMode);
async function getExtensions() {
  try {
    if (extensions.length == 0) {
      let api = await fetch("./data.json");
      let data = await api.json();
      extensions = data;
      localStorage.setItem("extensions", JSON.stringify(extensions));
      console.log(extensions);
    }
  } catch (error) {
    console.log("error", error);
  }
  displayExtensions(extensions);
}

getExtensions();
// display extensions

function displayExtensions(exten) {
  let data = ``;
  // if (exten.length ===0){

  //   extensionsRow.innerHTML = `
  //   <h3 class='empty active'>No extensions found </h3>
  //   `
  //   return
  // }
  for (let i = 0; i < exten.length; i++) {
    data += `
          <section data-name='${exten[i].name}' class="card hidden">
        <div class="exten-content">
          <img src="${exten[i].logo}" alt="" class="card-img">
          <div class="card-body">
            <h3 class="card-titel">${exten[i].name}</h3>
            <p class="card-text">
            ${exten[i].description}
            </p>
          </div>
        </div>
        <div class="tools">
          <button onclick="removeExte('${exten[i].name}')" >Remove</button>
          <label class="fild">
            <input type="checkbox" ${
              exten[i].isActive ? "checked" : ""
            } onchange='toggelActive("${exten[i].name}")'>
            <span class="switch ${exten[i].isActive ? "active" : ""}"></span>
          </label>
        </div>
      </section>
        `;
  }

  extensionsRow.innerHTML = data;

  requestAnimationFrame(() => {
    document.querySelectorAll(".card").forEach((e) => {
      e.classList.remove("hidden");
      e.classList.add("show");
    });
  });
}
function removeExte(name) {
  let indexExten = extensions.findIndex((e) => e.name == name);
  let card = document.querySelector(`.card[data-name='${name}']`);
  card.classList.add("hidden");
  extensions[indexExten].isActive = false;

  setTimeout(() => {
    extensions.splice(indexExten, 1);
    card.remove();
    localStorage.setItem("extensions", JSON.stringify(extensions));
  }, 400);
}

navLinks.forEach((link) => {
  let extenFliter = [];
  link.addEventListener("click", () => {
    if (link.innerHTML == "All") {
      extenFliter = extensions;
      removeAvtieForLink();
      link.classList.add("active");
    }
    if (link.innerHTML == "Active") {
      removeAvtieForLink();
      link.classList.add("active");
      extenFliter = extensions.filter((ext) => {
        return ext.isActive == true;
      });
    }
    if (link.innerHTML == "Inactive") {
      removeAvtieForLink();
      link.classList.add("active");
      extenFliter = extensions.filter((ext) => {
        return ext.isActive == false;
      });
    }
    displayExtensions(extenFliter);
  });
});
function removeAvtieForLink() {
  navLinks.forEach((link) => {
    link.classList.remove("active");
  });
}

function toggelActive(name) {
  let indexOfElement = extensions.findIndex((e) => e.name == name);
  extensions[indexOfElement].isActive = !extensions[indexOfElement].isActive;
  let card = document.querySelector(`.card[data-name='${name}']`);
  localStorage.setItem("extensions", JSON.stringify(extensions));

  let activeFilter = document.querySelector(".nav ul li.active").innerHTML;
  let switchEl = card.querySelector(".switch");
  let checkbox = card.querySelector("input[type='checkbox']");
  checkbox.checked = extensions[indexOfElement].isActive;
  switchEl.classList.toggle("active", extensions[indexOfElement].isActive);

  if (
    (activeFilter == "Active" && !extensions[indexOfElement].isActive) ||
    (activeFilter == "Inactive" && extensions[indexOfElement].isActive)
  ) {
    card.classList.add("hidden");
    card.classList.remove("show");
    setTimeout(() => {
      card.remove();
    }, 400);
  }
}

function filters() {
  let navLinkAtive = document.querySelector(".nav ul li.active").innerHTML;
  let extenFliter = [];
  if (navLinkAtive == "All") {
    extenFliter = extensions;
  }
  if (navLinkAtive == "Active") {
    extenFliter = extensions.filter((exten) => {
      return exten.isActive;
    });
  }
  if (navLinkAtive == "Inactive") {
    extenFliter = extensions.filter((exten) => {
      return !exten.isActive;
    });
  }
  displayExtensions(extenFliter);
}
