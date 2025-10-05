import heroImgSrc from "./asset/pic/1.jpg";
const starterImgPaths = [
   "lim-2-h300.jpg",
   "burger-3-h300.jpg", "krajan-4-h300.jpg", 
   "krajan-5-h300.jpg", "demirkan-6-h300.jpg"];
const starterImages = starterImgPaths.map(name => require(`./asset/pic/${name}`));
const starterTitels = [
  "Delicious Cheeseburger with French Fries",
  "Close-Up Shot of a Beef Burger on a Plate",
  "Shot of Burger on Gray With Green Lettuce Plate",
  "Big Tasty Hamburger With Sesame Plate",
  "Close-up of Tasty Hamburger  With Tomato",
  "Delicious Cheeseburger with French Fries"
]
const starterList = [];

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

const starterEle = document.createElement("fieldset");
const starterEleTitle = document.createElement("legend");
starterEleTitle.textContent = "Most Popular";

starterEle.classList.add(`list`);
starterEle.appendChild(starterEleTitle);
container.appendChild(starterEle);

