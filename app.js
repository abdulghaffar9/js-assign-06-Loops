


//For lLoop
// for(let i = 1; i <= 10; i++){
//     console.log("hello loops" + i)
// }


//While loop
// let i = 1;
// while(i <= 10){
//     console.log("value of i " + i);
//     i++
// }


//Do While loop
// let i = 1;
// do {
//     console.log(i);
//     i++
    
// } while (i <= 10);






//Practice Questions
// JavaScript Loops Assignments

// 1. Create an array of fruits like ["apple", "banana", "cherry"] and use a loop to log each fruit
// in the console.

//Solution
// let fruitArr = ["apple", "banana", "cherry","orange","grapes","melon"];

// for(let i =0; i <fruitArr.length; i++){
//     console.log(fruitArr[i] + i);
// }



// 2. Given an array of colors ["red", "green", "blue"], use a loop to add all the color names to
// a paragraph with the ID output using document.querySelector.

//Solution
// let colorArr = ["red", "green", "blue"];
// let para = document.querySelector("#para");
// para.style.color = colorArr[0];

// for(let i = 0; i< colorArr.length; i++){

//     para.innerHTML += `<li>${colorArr[i]}</li> <br>`
// }



// 3. Use a for loop to print numbers from 1 to 10 in the browser console.
//Solution
// for(let i = 1; i <=10; i++){
//     console.log(i);
// }


// 4. Use a while loop to print numbers from 5 to 1 in the console.
//Solution

// for(let i = 1; i =>5  ; i--){
//     console.log(i);
// }












// 5. Given an array of names ["Ali", "Sara", "Ahmed"], use a loop to change the text of a div
// with ID names to show all names separated by commas.

// Solution
// let namesArr = ["Ali", "Sara", "Ahmed"];
// let para = document.querySelector("#para");
// for(let i = 0; i < namesArr.length; i++){
//   para.innerHTML += `${namesArr[i]} <br>`;
// }


// 6. Change the text of a paragraph with ID status to "Loading..." using
// document.querySelector.

// Solution
// let para = document.querySelector("#para");
// para.innerText = "Loading....."





// 7. Use a loop to calculate the sum of numbers in an array [5, 10, 15] and display the total in
// a paragraph with ID sum.
//Solution
// debugger
// let para = document.querySelector("#para");
// let total = 0;
// let num = [5,10,15];
// for(let i = 0; i<num.length; i++){
//   total += num[i];
  
// }
// para.innerText = `Total of array: ${total}`;
// console.log(num)
// console.log(total)



// 8. Loop through an array of cities ["Karachi", "Lahore", "Quetta"] and display them as a
// single string in a div with ID cities.
//Solution
// let cityString = "";
// let citiesArr = ["Karachi", "Lahore", "Quetta"];
// for(let i = 0; i <citiesArr.length; i++){
//   cityString += citiesArr[i];
//   // console.log(cityString);
//   // console.log(citiesArr[i]);
// }

// let para = document.querySelector("#para");
// para.innerText = cityString;
// console.log(cityString);


// 9. Write a loop that counts from 1 to 20 and logs only the even numbers in the console.

// for(let i = 1; i<=200; i++){
//   // console.log(i);
//   if(i % 2 === 0){
//     console.log(`Even numbers are: ${i}`);
//   }
// }





// 10. Create an array of numbers [45, 22, 89, 100], and use a loop to find and display the
// largest number in a paragraph with ID max.

//solution
// let largestNum = 0;
// let numbers = [45,22,89,100];
// for(let i = 0; i < numbers.length; i++){

//    if(numbers[i] >largestNum){
//     largestNum = numbers[i];
// }
//    }
//    console.log(largestNum);

// console.log(largestNum);  


// // 11. Use document.querySelector to select a div with ID result and change its text to "Task
// Complete".
//Solution
// let para = document.querySelector("#para");
// para.innerText = "Task Complete"


// 12. Given an array of temperatures [30, 35, 32, 40], use a loop to calculate the average and
// display it inside an element with ID averageTemp.
//Solution
// let total = 0;
// let temperatures = [30, 35, 32, 40];
// for(let i = 0; i <temperatures.length; i++){
// total += temperatures[i];
// }

// let average = total / temperatures.length;
// console.log(total);
// console.log(average);



// 13. Create a loop that adds all the numbers from 1 to 100 and shows the total inside a
// paragraph with ID totalSum.
//Solution

// let total = 0;
// for(let i = 1; i <=100; i++){
// total += i;
// }
// console.log(total);

// let para = document.querySelector("#para");
// para.innerText = total;




// 14. Use a loop to print all values of the array ["dog", "cat", "bird"] into a single paragraph with
// ID animals.
//Solution

// let animalString = "";
// let animalArr = ["dog", "cat", "bird"];
// for(let i = 0; i< animalArr.length; i++){
//  animalString += animalArr[i];
// }

// console.log(animalString);
// let para = document.querySelector("#para");
// para.innerText = animalString;




// 15. Use document.querySelector to select a heading with ID title and change its text to
// "Welcome to JavaScript!".
//Solution

// let para = document.querySelector("#para");
// para.innerText = "Welcome to the world Javascript";




// 16. Create a loop that prints all numbers between 1 and 50 that are divisible by 5, and log
// them to the console.
//Solution
// for(let i = 1; i <= 50; i++){
//     if(i % 5 === 0){
//         console.log(i);
//     }
// }




// 17. Given an array of scores [80, 60, 90, 70], calculate how many scores are above 75 and
// display the count in a div with ID highScores.
//Solution
// let scores = [80, 60, 90, 70];
// for(let i = 0; i<scores.length; i++){
//     if(scores[i] > 75){
//         console.log(scores[i]);
//         console.log(i);
        
//     }
// // console.log(scores[i]);
// }




// 18. Select an element with ID message and change its text to "Updated successfully" using
// document.querySelector.

// let para = document.querySelector("#para");
//  para.innerText = "Updated Successfully";



// 19. Create an array of subjects like ["Math", "Science", "English"], and use a loop to show
// them in a paragraph with ID subjectsList.
// Solution


// let para = document.querySelector("#para");
// let subects = ["Math", "Science", "English"];
// for (let i=0; i < subects.length; i++){
// para.innerHTML += subects[i];
// }



// 20. Write a loop that prints numbers from 10 down to 1 and shows the result inside a Given
// an array of numbers [5, 10, 15, 20], use a loop to calculate and print the sum of all
// elements.
//Solution
//loop for printing numbers 10 to 1;
// let numbers = [];
// for(let i = 10; i >0; i--){
//     numbers.push(i);
// }
// console.log(numbers);


// //loop to calculate and prit sum of all elements
// let total = 0;
// for(let j = 0; j<numbers.length; j++){
// total += j;
// }
// console.log(total);

// 21. Create a loop that finds the largest number in an array [45, 67, 12, 89, 34].
//Solution

// let largestNum = 0;
// let numbers = [45,67,12,89,34];
// for(let i = 0; i < numbers.length; i++){

//    if(numbers[i] >largestNum){
//     largestNum = numbers[i];
// }
//    }
//    console.log(largestNum);



// 22. Use a loop to count how many numbers in an array [3, 8, 6, 1, 9, 2] are even.
//Solution
// let array = [3, 8, 6, 1, 9, 2];
// let evenArr = [];
// for(let i =0; i <array.length; i++){
//     if(array[i] % 2 === 0){
//         evenArr.push(i);
//     }
// }
// console.log(evenArr.length);




// 23. Write a loop that calculates the average of numbers in an array [20, 30, 40, 50].

//Solution 


// let array = [20,30,40,50];
// let total = 0;

// for(let i =0; i<array.length; i++){
// total +=array[i];

// }
// console.log(total);
// let average = total / array.length;
// console.log(average);



// 24. Given an array [2, 4, 6, 8, 10], use a loop to create a new array where each value is
// multiplied by 3.
//Solution
// let array = [2, 4, 6, 8, 10];
// let multipleOf3 = [];
// for(let i =0; i<array.length; i++){
// multipleOf3.push(array[i] *3);
// }

// console.log(array);
// console.log(multipleOf3);

// 25. Loop through an array [1, 3, 5, 7, 9] and count how many elements are greater than 4.
// let array = [1, 3, 5, 7, 9];
// let greaterThan4 = [];
// for(let i = 0; i< array.length; i++){
//     if(array[i] > 4){
//         greaterThan4.push(i);
//     }
// }
// console.log(greaterThan4.length);


// 26. Given an array [10, 15, 20, 25, 30], use a loop to add only the numbers divisible by 5.
//
// let array = [10, 15, 20, 25, 30];
// let sum = 0;
// let divisibleBy5 = [];
// for(let i =0; i < array.length; i++){
//     if(array[i] % 5 === 0){
//         divisibleBy5.push(array[i]);
//         console.log("divisible")
//     }
// }

// console.log(divisibleBy5);
// console.log(sum);


// for(let j = 0; j < divisibleBy5.length; j++){
// sum += j;
// }
// console.log(sum);


// 27. Write a loop that checks if a number 25 exists in the array [10, 20, 30, 40, 25].
//Solution

// let array = [10, 20, 30, 40, 25];
// if(array.includes(25)){
//     console.log("It includes 25")
// }

// 28. Given two arrays [1, 2, 3] and [4, 5, 6], use a loop to create a third array containing the
// sum of corresponding elements.

// let array1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let sumArr = array1.concat(arr2);
// console.log(sumArr);

// let sum = 0;
// for(let i = 0; i< sumArr.length; i++){
//     sum+= i;
// }
// console.log(sum);


// 29. Use a loop to find the second-largest number in an array [10, 99, 23, 87, 56].
//Solution
// let array = [10, 99, 23, 87, 56];
// let largestNum = 0;
// let secondLargest = 0;
// for(let i = 0; i < array.length; i ++){
//     if(array[i] > largestNum){
//         seconLargest = largestNum;
//         largestNum = array[i];

//     } else if(array[i] > secondLargest && array[i] < largestNum){
//         secondLargest = array[i];
//     }
// }

// console.log(secondLargest);
// console.log(largestNum);






// 30. Given an array [1, 2, 3, 4, 5], reverse the array manually using a loop (don’t use
// .reverse()).

//Solution
// let array = [1, 2, 3, 4, 5];
// for(let i = array.length; i > 0; i--){
//     console.log(i);
// }


// 31. Write a loop that finds and prints all the prime numbers between 1 and 50.

// for(let i =1; i <= 50; i++ ){
//     // console.log(i);
//     if(i % 1 === 0 || i % i === 0){
//         console.log(i);
//     }
// }

// 32. Create a loop that finds the difference between the largest and smallest numbers in an
// array [11, 4, 99, 2, 47].





// 33. Given an array [0, -1, -5, 6, 8, -3], count how many negative numbers are in the array.
//Solution
// let array = [0, -1, -5, 6, 8, -3];
// let negativeNum = [];
// for(let i = 0; i< array.length; i++){
//     if(array[i] < 0){
//         negativeNum.push(i);
        
//     }
  
// }
// console.log(negativeNum.length);

// 34. Loop through an array of numbers and create a new array that only contains odd
// numbers.
//Solution
// let numbers = [];
// for(let i = 1; i <= 10; i++ ){
//     if(i % 3 === 0){
//         numbers.push(i);
//     }
// }

// console.log(numbers);

// 35. Use a loop to remove all zeroes from an array [0, 1, 0, 3, 0, 5] and store the non-zero
// elements in a new array.
//Solution
// let array =[0, 1, 0, 3, 0, 5];
// for(let i =0; i < array.length; i++){
//     if(array.includes(0)){
//         console.log(i);
//     }
// }

// 36. Given an array [1, 2, 3, 4, 5, 6], use a loop to swap the first and last elements.
//Solution
// let array = [1, 2, 3, 4, 5, 6];
// console.log(array);
// let firstEl = array[0];
// let lastEl = array[array.length-1];
// console.log(firstEl);
// console.log(lastEl);

// for(let i = 0; i<1; i++){
//     array.splice(0,1,lastEl);
//     array.splice(5,1,firstEl);
// }

// console.log(array)


// 37. Write a loop that checks whether all numbers in an array [2, 4, 6, 8] are even.
//Solution
// let array = [2, 4, 6, 8];
// for(let i =0; i<array.length; i++){
//     if(array[i] % 2 === 0){
//         console.log("all are even");
//         }else{
//             console.log("all are odd");
//         }
// }




// 38. Create a loop that counts how many numbers in [5, 10, 15, 20, 25] are greater than or
// equal to the average of the array.
// let array = [5, 10, 15, 20, 25];
// let total = 0;

// for(let i =0; i<array.length; i++){
// total +=array[i];

// }
// console.log(total);
// let average = total / array.length;
// console.log(average);


// 39. Given an array [2, 2, 2, 2, 2], use a loop to check whether all elements are equal.
//Solution
// let array = [2, 2, 2, 2, 2];
// let isEqual = true;
// for(let i = 0; i<array.length; i++){
//     if(array[i] !== array[0]){
//         isEqual = false;
        
//     }
// }

// console.log(isEqual);



//find vowels in string

// let sentence = "javascript is an amaing language";

// let vowels = 0;
// for(let i = 0; i < sentence.length; i++){
//     if(sentence[i] === "a" || sentence[i] === "e" || sentence[i] === "i" || sentence[i] === "o" || sentence[i] === "u"){
//         vowels += 1;
//       console.log(sentence[i]);
//     }
// }

// console.log(vowels)