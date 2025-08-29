'use strict'

//DOM Selection
const theme = document.querySelector(".theme")
const swipe = document.querySelectorAll("input")
const remove = document.querySelectorAll(".remove")
const body = document.querySelector("body")
const header = document.querySelector("header")
const section = document.querySelectorAll("section")
const h1 = document.querySelector("h1")
const h2 = document.querySelectorAll("h2")
const p = document.querySelectorAll("p")
const buttons = document.querySelectorAll(".button")

//change theme
theme.addEventListener(
    'click',function(){
        body.classList.toggle('light-theme')
        header.classList.toggle('light-theme')

        for (let eachSection of section){
            eachSection.classList.toggle('light-theme')
        }
        h1.classList.toggle('light-theme')

        for (let eachh2 of h2) {
            eachh2.classList.toggle('light-theme')
        }

        for (let eachp of p){
            eachp.classList.toggle('light-theme')
        }

        for (let button of buttons){
            button.classList.toggle('light-theme')
        }

        for (let removeButton of remove){
            removeButton.classList.toggle('light-theme')
        }

        theme.classList.toggle('light-theme')

        if (body.classList.contains('light-theme')){
            theme.src= "./images/icon-moon.svg";
        }
        else{
            theme.src= "./images/icon-sun.svg";
        }
    }
)

//Remove Button
for(let num = 0; num < 12; num++){
let swipeValue = false;
remove[num].addEventListener(
    'click', function(){
        if (swipeValue){
            swipe[num].value = 2;
        }
        else {
            swipe[num].value = 1;
        }
        swipeValue = !swipeValue;
    }
)
}

//All Button
buttons[0].addEventListener(
    'click',function(){
        for (let num = 0; num < 12; num++){
            section[num].style.display="grid";
        }
    }
)

//Active Button
buttons[1].addEventListener(
    'click',function(){
        for (let num = 0; num <12; num++){
            if (swipe[num].value==1){
                section[num].style.display="none";
            }
            else if (swipe[num].value==2){
                section[num].style.display="grid";
            }
        }
    }
)

//Inactive Button
buttons[2].addEventListener(
    'click',function(){
        for (let num = 0; num <12; num++){
            if (swipe[num].value==2){
                section[num].style.display="none"
            }
            else if (swipe[num].value==1){
                section[num].style.display="grid"
            }
        }
    }
)