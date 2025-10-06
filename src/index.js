import "./reset.css"
import "./style.css";



import {init} from "./page-load.js";


import {homeContent} from "./home.js";
import {menuContent} from "./menu.js";
import {contactContent} from "./contact.js";

const content = document.querySelector("#content");
const btnHome = document.querySelector(`#btn-home`);
const btnMenu = document.querySelector(`#btn-menu`);
const btnContact = document.querySelector(`#btn-contact`);

 homeContent();
 
btnHome.addEventListener("click", 
  () => {
    console.log("btn home clicked");
    content.textContent = "";
    homeContent();
  })

btnMenu.addEventListener("click", 
  () => {
    console.log("btn menu clicked");
    content.textContent = "";
    menuContent();
  })

btnContact.addEventListener("click", 
  () => {
        console.log("btn contact clicked");
    content.textContent = "";
    contactContent();
  })

console.log("index 3");
