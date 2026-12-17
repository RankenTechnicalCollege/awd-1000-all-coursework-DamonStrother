"use strict";
/*    JavaScript 7th Edition
      Chapter 5
      Project 05-03

      Project to create a table of headings from an article
      Author: Damon Strother
      Date:   

      Filename: project05-03.js
*/

"use strict";

// Reference the source document and table of contents
let sourceDoc = document.getElementById("source_doc");
let toc = document.getElementById("toc");
let headingCount = 1;
const heading = "H2";

// Loop through the elements in the source document
for (let n = sourceDoc.firstElementChild; n !== null; n = n.nextElementSibling) {

      // Check if the element is an H2 heading
      if (n.nodeName === heading) {

            // Create an anchor element
            let anchor = document.createElement("a");
            anchor.name = "doclink" + headingCount;

            // Insert the anchor before the first child
            n.insertBefore(anchor, n.firstChild);

            // Create a list item and link element
            let listItem = document.createElement("li");
            let link = document.createElement("a");

            // Append the link to the list item
            listItem.appendChild(link);

            // Set the link text and destination
            link.textContent = n.textContent;
            link.href = "#doclink" + headingCount;

            // Append the list item to the table of contents
            toc.appendChild(listItem);

            // Increase the heading count
            headingCount++;
      }
}