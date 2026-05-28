import {

  db

}

from "./firebase.js";

import {

  collection,
  getDocs,
  query,
  orderBy

}

from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";


const filesContainer =
document.getElementById("filesContainer");

const searchInput =
document.getElementById("searchInput");

let allFiles = [];


// LOAD FILES

async function loadFiles(){

  const q = query(

    collection(db,"files"),

    orderBy("createdAt","desc")

  );

  const querySnapshot =
  await getDocs(q);

  allFiles = [];

  querySnapshot.forEach(doc => {

    allFiles.push(doc.data());

  });

  renderFiles(allFiles);

}


// RENDER FILES

function renderFiles(files){

  filesContainer.innerHTML = "";

  if(files.length === 0){

    filesContainer.innerHTML = `

      <div class="empty-state">

        No files found

      </div>

    `;

    return;

  }

  files.forEach(file => {

    filesContainer.innerHTML += `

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
        class="download-btn"
        onclick="window.open('${file.link}')">

          Download

        </button>

      </div>

    `;

  });

}


// SEARCH

searchInput.addEventListener("input", () => {

  const value =
  searchInput.value.toLowerCase();

  const filteredFiles =
  allFiles.filter(file =>

    file.name.toLowerCase().includes(value)

  );

  renderFiles(filteredFiles);

});


loadFiles();