import heroImgSrc from "./asset/pic/1.jpg";
const mainImgPaths = [
  "lim-2-h300.jpg",
  "burger-3-h300.jpg", "krajan-4-h300.jpg",
  "krajan-5-h300.jpg", "demirkan-6-h300.jpg"];
const soupImgPaths = [
  "appas-0-h300.jpg", "griss-4-h300.jpg", "appas-2-h300.jpg.jpg",
  "lakhotia-3-h300.jpg", "appas-1-h300.jpg"];
const starterImgPaths = [
  "st-kaboompics-1-h300.jpg", "st-buloczka-2-h300.jpg",
  "st-barbee-3-h300.jpg", "st-aceron-4-h300.jpg"
];



const mainImages = findImgPath(mainImgPaths);
const soupsImages = findImgPath(soupImgPaths);
const starterImages = findImgPath(starterImgPaths);


const mainTitels = [
  "Delicious Cheeseburger with French Fries",
  "Close-Up Shot of a Beef Burger on a Plate",
  "Shot of Burger on Gray With Green Lettuce Plate",
  "Big Tasty Hamburger With Sesame Plate",
  "Close-up of Tasty Hamburger  With Tomato",
  "Delicious Cheeseburger with French Fries"
]

const soupsTitels = [
  "A Meal on a Black Background",
  "Fish Soup in Bow  Ceramic Bowl",
  "Delicious Indian Mutton Curry",
  "Spicy Chicken Curry in Copper",
  "Soup with Dimsums and Ceramic",
]

const starterTitle = [
  "Vegetable salad",
  "Photography of Sushi",
  "Sushi Set Over a Wooden Tray",
  "Mouthwatering andSurface"
]

const mainList = [];
const soupsList = [];
const starterList = [];



class Food {
  constructor(title, imagePath) {
    this.title = title;
    this.imagePath = imagePath;
    this.price = `$9.45`;
  }
}

function findImgPath(arrOfSec) {
  return arrOfSec.map(name => require(`./asset/pic/${name}`));
}

export function createItem(ele, obj, i) {
  console.log(ele);
  console.log(obj);
  console.log(i);
  let item = document.createElement("div");
  item.classList.add(`item`, `item${i}`);
  ele.appendChild(item);

  let img = document.createElement("img");
  img.classList.add(`item-img`);
  img.src = obj.imagePath;
  item.appendChild(img)

  let title = document.createElement("h2");
  title.classList.add(`title`, `title${i}`);
  title.textContent = obj.title;
  item.appendChild(title);

  let price = document.createElement("p");
  price.classList.add(`price`, `price${i}`);
  price.textContent = obj.price;
  item.appendChild(price);
}


export function createNewSection(secTitle) {
  const newSection = document.createElement("fieldset");
  const newSectionTitle = document.createElement("legend");
  newSectionTitle.textContent = secTitle;
  newSection.classList.add(secTitle.toLowerCase(), `list`)
  newSection.appendChild(newSectionTitle);
  content.appendChild(newSection);
}

function createFoodObj(titleArr, PathImgArr, keepArr) {
  for (let i = 0; i < PathImgArr.length; i++) {
    const foodItem = new Food(titleArr[i], PathImgArr[i]);
    keepArr.push(foodItem);
  }
}

export function fillSecWithItems(section, list) {
  for (let i = 0; i < list.length; i++) {
    createItem(section, list[i], i)
  }
}

// const saladEle = document.querySelector(".salad");
// const dessertsEle = document.querySelector(".desserts");
// const beveragesEle = document.querySelector(".beverages");


//---------------Create objects----------------------------
const picture = document.querySelector("picture");

createFoodObj(mainTitels, mainImages, mainList);
createFoodObj(soupsTitels, soupsImages, soupsList);
createFoodObj(starterTitle, starterImages, starterList);

export let mostPopularFoodList = [mainList[1], soupsList[4], starterList[3]]


export function menuContent() {
  createNewSection("Starter");
  createNewSection("Main");
  createNewSection("Soups");
  const starterEle = document.querySelector(".starter");
  const mainEle = document.querySelector(".main");
  const soupsEle = document.querySelector(".soups");
  fillSecWithItems(mainEle, mainList);
  fillSecWithItems(soupsEle, soupsList);
  fillSecWithItems(starterEle, starterList);

}
console.log("Menu 4");

