import { createNewSection } from "./menu.js";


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
message.append(textarea, submitBtn);


let details = document.createElement("div");
details.classList.add(`details`);
let detailsTitle = document.createElement("label");
detailsTitle.classList.add(`detail-title`);
detailsTitle.textContent = `OR Contact us via`;
let emailLabel = document.createElement("label");
emailLabel.classList.add(`email`);
emailLabel.textContent = `Email: odin@in.info`;
let phoneLabel = document.createElement("label");
phoneLabel.classList.add(`phone`);
phoneLabel.textContent = `Phone: +1 (000) 000 0000`;

details.append(detailsTitle, emailLabel, phoneLabel);
contactUs.append(message, details);


