/*    JavaScript 7th Edition
      Chapter 3
      Project 03-01

      Application to calculate total order cost
      Author: 
      Date:   

      Filename: project03-01.js
*/

"use strict";

(function () {
      const menuItems = document.getElementsByClassName("menuItem");
      const billTotal = document.getElementById("billTotal");
      const length = menuItems.length;

      // Add a click event to each menu item
      for (let i = 0; i < length; i++) {
            menuItems[i].addEventListener("click", calcTotal);
      }

      // Calculate the total
      function calcTotal() {
            let orderTotal = 0;

            for (let i = 0; i < length; i++) {
                  if (menuItems[i].checked) {
                        orderTotal += Number(menuItems[i].value);
                  }
            }

            billTotal.innerHTML = formatCurrency(orderTotal);
      }

      // Format the total as money
      function formatCurrency(value) {
            return "$" + value.toFixed(2);
      }
})();




// Function to display a numeric value as a text string in the format $##.## 
function formatCurrency(value) {
      return "$" + value.toFixed(2);
}