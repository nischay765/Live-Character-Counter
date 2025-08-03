// 📘 JavaScript Concepts Used in Character Counter Project

// 1️⃣ DOM Manipulation
// 2️⃣ Event Listeners
// 3️⃣ String Properties
// 4️⃣ Conditional Statements
// 5️⃣ Styling via JavaScript

const textarea = document.querySelector('#text-input');
const count = document.querySelector('#char-count');

const maxLimit = 15;
textarea.addEventListener('input',() =>{
    let value = textarea.value.length;
    if(value > maxLimit){
        count.textContent = 'bs kar bhai kitna likhega'
        count.style.color = 'red'
        
    }else{
        count.textContent = `${value} / ${maxLimit}`;
        count.style.color = '#0077ff'

    }
})

