"use strict";
/*    JavaScript 7th Edition
      Chapter 5
      Project 05-01

      Project to present an online quiz with a countdown clock
      Author: Damon Strother
      Date:   11/11/2026

      Filename: project05-01.js
*/

// Constants to set the time given for the quiz in seconds
// and the correct answers to each quiz question
const quizTime = 20;
const correctAnswers = ["10", "4", "-6", "5", "-7"];

// Elements in the quiz page
let startQuiz = document.getElementById("startquiz");
let quizClock = document.getElementById("quizclock");
let overlay = document.getElementById("overlay");

// Initialize the quiz time
quizClock.value = quizTime;
let timeLeft = quizTime;

// Declare the ID for timed commands
// and the node list for questions
let timeID;
let questionList = document.querySelectorAll("div#quiz input");

// Start the quiz
startQuiz.onclick = function() {
   timeLeft = quizTime;
   quizClock.value = timeLeft;

   for (let i = 0; i < questionList.length; i++) {
      questionList[i].classList.remove("wronganswer");
   }

   overlay.className = "showquiz";
   timeID = setInterval(countdown, 1000);
};

// Function to count down the quiz time
function countdown() {
   if (timeLeft === 0) {
      clearInterval(timeID);

      let totalCorrect = checkAnswers();

      if (totalCorrect === correctAnswers.length) {
         alert("Congratulations! You got 100%!");
      } else {
         alert("You got " + (correctAnswers.length - totalCorrect) + " incorrect answers.");

         timeLeft = quizTime;
         quizClock.value = timeLeft;
         overlay.className = "hidequiz";
      }

   } else {
      timeLeft--;
      quizClock.value = timeLeft;
   }
}

/*------------- Function to check the student answers ----------------*/
function checkAnswers() {
   let correctCount = 0;

   for (let i = 0; i < questionList.length; i++) {
      if (questionList[i].value === correctAnswers[i]) {
         correctCount++;
         questionList[i].className = "";
      } else {
         questionList[i].className = "wronganswer";
      }
   }
   return correctCount;
}