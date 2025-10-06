import { createNewSection } from "./menu.js";
import alexPic from "./asset/pic/alex.webp"
import teganPic from "./asset/pic/tegan.webp"
import morganPic from "./asset/pic/morgan.webp"


export function contactContent() {

  const content = document.querySelector("#content");
  createNewSection("Contact-us");
  const contactUs = document.querySelector(".contact-us");
  let message = document.createElement("div");
  message.classList.add(`message`);

  const textarea = document.createElement('textarea');
  textarea.placeholder = `Write your Message!`;
  textarea.rows = 5;
  textarea.cols = 30;

  const submitBtn = document.createElement('button');
  submitBtn.type = 'submit';
  submitBtn.textContent = 'Submit';

  let details = document.createElement("div");
  details.classList.add(`details`);

  let detailsTitle = document.createElement("label");
  detailsTitle.classList.add(`detail-title`);
  detailsTitle.textContent = `Contact us Today: `;

  let emailLabel = document.createElement("label");
  emailLabel.classList.add(`email`);
  emailLabel.textContent = `odin@in.info`;

  let phoneLabel = document.createElement("label");
  phoneLabel.classList.add(`phone`);
  phoneLabel.textContent = `+1 (000) 000 0000`;

  message.append(textarea, submitBtn);
  details.append(detailsTitle, emailLabel, phoneLabel);
  contactUs.append(message, details);
  content.appendChild(contactUs)

  createUserReview();
}




//------------------------------------

class Review {
  constructor(name, img, comment) {
    this.name = name;
    this.img = img;
    this.comment = comment;
  }
}

function createUserReview() {
  createNewSection("Reviews");
  const review = document.querySelector(".reviews");

  const comment1 =`The burgers here are amazing! Juicy, perfectly cooked, and
   the buns are soft and fresh. Highly recommend the cheese burger.`;
  const comment2 = `Great atmosphere and friendly staff. Loved the spicy chicken
   burger, it had just the right kick!`;
  const comment3 =`Good value for the price. The veggie burger was surprisingly 
  tasty and filling. Would come back for sure.`;

  const alex = new Review("Alex", alexPic, comment1);
  const tegan = new Review("Tegan", teganPic, comment2);
  const morgan = new Review("Morgan", morganPic, comment3);

  createItem(review, alex);
  createItem(review, tegan);
  createItem(review, morgan);
  content.appendChild(review);
}


function createItem(ele, obj) {

  let card = document.createElement("div");
  card.classList.add(`card`);

  let username = document.createElement("p");
  username.classList.add(`card-username`);
  username.textContent = obj.username;
  card.appendChild(username);

  let img = document.createElement("img");
  img.classList.add(`card-img`);
  img.src = obj.img;
  card.appendChild(img)

  let comment = document.createElement("p");
  comment.classList.add(`card-comment`);
  comment.textContent = obj.comment;
  card.appendChild(comment);
  ele.appendChild(card);

}
