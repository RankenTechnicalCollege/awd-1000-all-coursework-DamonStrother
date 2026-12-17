/*    JavaScript 7th Edition
      Chapter 2
      Project 02-03

      Application to return the shape of a clicked object
      Author: 
      Date:   

      Filename: project02-03.js
 */

"use strict";

// Get elements from the HTML
const feedback = document.getElementById("feedback");
const square = document.getElementById("square");
const triangle = document.getElementById("triangle");
const circle = document.getElementById("circle");

// Square mouseover and mouseout events
square.onmouseover = function () {
      feedback.innerHTML = "You're hovering over the square";
}

square.onmouseout = function () {
      feedback.innerHTML = "";
}

// Triangle mouseover and mouseout events
triangle.onmouseover = function () {
      feedback.innerHTML = "You're hovering over the triangle";
}

triangle.onmouseout = function () {
      feedback.innerHTML = "";
}

// Circle mouseover and mouseout events
circle.onmouseover = function () {
      feedback.innerHTML = "You're hovering over the circle";
}

circle.onmouseout = function () {
      feedback.innerHTML = "";
}