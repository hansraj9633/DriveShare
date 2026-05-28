```javascript
import {

  auth,
  db

}

from "./firebase.js";

import {

  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut

}

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

import {

  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy

}

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";


// ELEMENTS

const loginBtn =
document.getElementById("loginBtn");

const loginBox =
document.getElementById("loginBox");

const adminDashboard =
document.getElementById("adminDashboard");


// LOGIN

loginBtn.addEventListener("click", async () => {

  const email =
  document.getElementById("adminEmail").value;

  const password =
  document.getElementById("adminPassword").value;

  try{

    await signInWithEmailAndPassword(

      auth,
      email,
      password

    );

  }

  catch(error){

    alert(error.message);

  }

});


// AUTH CHECK

onAuthStateChanged(auth, user => {

  if(user){

    loginBox.classList.add("hidden");

    adminDashboard.classList.remove("hidden");

    loadFiles();

  }

});


// LOGOUT

document.getElementById("logoutBtn")

.addEventListener("click", async () => {

  await signOut(auth);

  location.reload();

});


// ADD FILE

document.getElementById("addFileBtn")

.addEventListener("click", async () => {

  const name =
  document.getElementById("fileName").value;

  const size =
  document.getElementById("fileSize").value;

  const icon =
  document.getElementById("fileIcon").value || "📄";

  let link =
  document.getElementById("fileLink").value;

  if(!name || !link){

    alert("Please fill required fields");

    return;

  }

  // CONVERT DRIVE LINK

  link = convertDriveLink(link);

  try{

    await addDoc(

      collection(db,"files"),

      {

        name,
        size,
        icon,
        link,
        createdAt: new Date()

      }

    );

    clearInputs();

    loadFiles();

    alert("File uploaded successfully");

  }

  catch(error){

    console.error(error);

    alert(error.message);

  }

});


```javascript id="c0x7gd"
// LOAD FILES

async function loadFiles(){

  const container =
  document.getElementById("adminFilesContainer");

  container.innerHTML = "";

  const q = query(

    collection(db,"files"),

    orderBy("createdAt","desc")

  );

  const querySnapshot =
  await getDocs(q);

  querySnapshot.forEach(fileDoc => {

    const file = fileDoc.data();

    container.innerHTML += `

      <div class="file-item">

        <div class="file-info">

          <div class="file-icon">

            ${file.icon}

          </div>

          <div>

            <div class="file-name">

              ${file.name}

            </div>

            <div class="file-size">

              ${file.size}

            </div>

          </div>

        </div>

        <button
          class="delete-btn"
          onclick="deleteFile('${fileDoc.id}')">

          Delete

        </button>

      </div>

    `;

  });

}


// DELETE FILE

window.deleteFile = async function(id){

  await deleteDoc(

    doc(db,"files",id)

  );

  loadFiles();

};


// DRIVE LINK CONVERTER

function convertDriveLink(url){

  const match =
  url.match(/\/d\/(.*?)\//);

  if(match && match[1]){

    return `https://drive.google.com/uc?export=download&id=${match[1]}`;

  }

  return url;

}


// CLEAR INPUTS

function clearInputs(){

  document.getElementById("fileName").value = "";

  document.getElementById("fileSize").value = "";

  document.getElementById("fileIcon").value = "";

  document.getElementById("fileLink").value = "";

}
