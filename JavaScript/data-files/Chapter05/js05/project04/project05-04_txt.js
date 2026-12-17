"use strict";
/*    JavaScript 7th Edition
      Chapter 5
      Project 05-04

      Project to display footnotes in a popup window
      Author: Damon Strother
      Date:   

      Filename: project05-04.js
*/

// Node list of phrases that are associated with footnotes
let phrases = document.querySelectorAll("article blockquote dfn");

"use strict";

// Get all of the marked phrases
phrases = document.getElementsByTagName("dfn");

// Loop through all of the phrases
for (let i = 0; i < phrases.length; i++) {

      // Open a popup when a phrase is clicked
      phrases[i].onclick = function () {

            // Create the phrase heading
            let phrase = document.createElement("h1");
            phrase.textContent = this.textContent;

            // Create the footnote paragraph
            let footnote = document.createElement("p");
            footnote.textContent = footnotes[i];
            footnote.style = "font-style: italic; font-size: 1.2em;";

            // Create the close button
            let closeButton = document.createElement("input");
            closeButton.type = "button";
            closeButton.value = "Close Footnote";
            closeButton.style = "display: block; margin: 10px auto";

            // Open the popup window
            let popup = window.open("", "footnote", "width=300,height=200,top=100,left=100");

            // Set the popup window styles
            popup.document.body.style = "background-color: ivory; font-size: 16px; padding: 10px;";

            // Add the elements to the popup window
            popup.document.body.appendChild(phrase);
            popup.document.body.appendChild(footnote);
            popup.document.body.appendChild(closeButton);

            // Close the popup when the button is clicked
            closeButton.onclick = function () {
                  popup.close();
            };
      };
}