import heroImgSrc from "./asset/pic/1.jpg";
import { createNewSection, fillSecWithItems, mostPopularFoodList } from "./menu.js";


export function homeContent() {
const header = document.querySelector("header");
const content = document.querySelector("#content");
const picture = document.createElement("picture");
const heroImg = document.createElement("img");

picture.classList.add("hero-container")

heroImg.src = heroImgSrc;
content.classList.add(`content`);

content.appendChild(picture);

createOffer(9.45);

createNewSection("Most-Popular");
const mostPopular = document.querySelector(".most-popular");
fillSecWithItems(mostPopular, mostPopularFoodList);
picture.appendChild(heroImg);

}

function createOffer(price) {
createNewSection("Offer");
const offer = document.querySelector(".offer");
const offerText = document.createElement("p");
offerText.classList.add("offerText");
offerText.textContent = "Today's Offer: Any Order for only $" + price;
offer.appendChild(offerText);
}