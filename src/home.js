import heroImgSrc from "./asset/pic/1.jpg";
import {createNewSection, fillSecWithItems, mostPopularFoodList} from "./menu.js";

const body = document.querySelector("body");
const header = document.querySelector("header");
const picture = document.createElement("picture");
const heroImg = document.createElement("img");

picture.appendChild(heroImg);
header.appendChild(picture);
heroImg.src = heroImgSrc;

const container = document.createElement("div");
container.classList.add(`container`);
body.appendChild(container);


createNewSection("Most-Popular");
const mostPopular = document.querySelector(".most-popular");
fillSecWithItems(mostPopular, mostPopularFoodList);


