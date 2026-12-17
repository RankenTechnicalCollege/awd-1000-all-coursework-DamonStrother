"use strict";
/*    JavaScript 7th Edition
      Chapter 5
      Project 05-02

      Project to move images between a photo bucket and photo list.
      Author: Damon Strother
      Date:   

      Filename: project05-02.js
*/

"use strict";

// Get the photo bucket and photo list
let photoBucket = document.getElementById("photo_bucket");
let photoList = document.getElementById("photo_list");

// Get all of the photos in the photo bucket
let photos = photoBucket.getElementsByTagName("img");

// Add an event listener to each photo
for (let i = 0; i < photos.length; i++) {
      photos[i].onclick = function () {

            // Create a new list item
            let newPhoto = document.createElement("li");

            // Create a copy of the selected photo
            let photo = this.cloneNode(true);

            // Add the photo to the list item
            newPhoto.appendChild(photo);

            // Add the list item to the photo list
            photoList.appendChild(newPhoto);

            // Remove the photo from the photo bucket
            this.remove();

            // Add an event listener to return the photo
            photo.onclick = function () {
                  photoBucket.appendChild(this);
                  this.remove();
            };
      };
}