//>>==1==>> HTML Elements
var siteName = document.getElementById("bookmarkName");
var siteURL = document.getElementById("bookmarkURL");
var tableDetails = document.getElementById("tableDetails");
var closeBtn = document.getElementById("closeBtn");
var alertBox = document.querySelector(".box-info");
var deleteBtn;
var visitBtn;
var bookmarks = [];

// localStorage
if (localStorage.getItem("bookmarksList")){
bookmarks=JSON.parse(localStorage.getItem("bookmarksList"));
for (var i = 0; i < bookmarks.length; i++) {
  displayBookmark(i);
}
}
//>>==3==>> HTML Functions
// add function
function addSiteInfo() {
  if (siteName.classList.contains("is-valid") 
    &&siteURL.classList.contains("is-valid")) {
    var bookmark = {
      siteName: capitalize(siteName.value),
      siteURL: siteURL.value,
    };
    bookmarks.push(bookmark);  
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
    displayBookmark(bookmarks.length - 1);
    clearInput();
    siteName.classList.remove("is-valid");
    siteURL.classList.remove("is-valid");
  } else {
    showAlert();
  }
}
function clearInput() {
  siteName.value = "";
  siteURL.value = "";
}
function capitalize(str) {
  let strArr = str.split("");
  strArr[0] = strArr[0].toUpperCase(); 
  return strArr.join("");
}
// delete function
function deleteBookmark(index){
bookmarks.splice(index,1);
localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
tableDetails.innerHTML = "";
for (var i = 0; i < bookmarks. length; i++) {
displayBookmark(i);
}
}
// visit function
function visitSite(index) {
    var url = bookmarks[index].siteURL;
    if (!/^https?:\/\//.test(url)) {
        url = "https://" + url;
    }
    window.open(url, "_blank");
}

// display function
function displayBookmark(indexOfSite){
  var newBookmark=`
  <tr>
  <td>${indexOfSite+1}</td>
  <td>${bookmarks[indexOfSite].siteName}</td>
  <td><button id="visitBtn" class="btn btn-visit btn-md btn-success" onclick="visitSite(${indexOfSite})">
  <i class="fa-solid fa-eye pe-2"></i> Visit
  </button>
  </td>
  <td><button id="deleteBtn" class="btn btn-delete btn-md btn-success" onclick="deleteBookmark(${indexOfSite})">
  <i class="fa-solid fa-trash-can"></i> Delete
  </button>
  </td>
 </tr>
`
tableDetails. innerHTML += newBookmark;
}

var nameRegex = /^\w{3,}(\s+\w+)*$/;
var urlRegex = /^(https?:\/\/)?(www\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/;
// Events
siteName.addEventListener("input", function () {
    validate(siteName, nameRegex);
});

siteURL.addEventListener("input", function () {
    validate(siteURL, urlRegex);
});

// validate
function validate(element, regex) {
    var testRegex = regex;
    if (testRegex.test(element.value)) {
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
    } else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
    }
}
function showAlert() {
    alertBox.classList.remove("d-none");
}
closeBtn.addEventListener("click", function() {
    alertBox.classList.add("d-none");
});
