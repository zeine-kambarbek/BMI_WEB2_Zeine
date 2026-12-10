# BMI Calculator with Node.js and Express

## 1. Student Information

- **Name:** Zeine Kambarbek
- **Group:** SE-2510

## 2. Objective

The objective of this project is to develop a BMI Calculator using Node.js and Express. The application accepts the user's weight and height, calculates BMI, validates input data, and displays the result with a corresponding category.

## 3. Project Setup

First, I created a Node.js project using `npm init -y` and installed Express using `npm install express`.

I created the main server file `server.js` and a `public` folder containing HTML and CSS files.<img width="256" height="172" alt="Screenshot 2026-12-10 143412" src="https://github.com/user-attachments/assets/eeb0a30c-8ea5-4726-94cb-407f3444ac78" />


<img width="186" height="178" alt="Screenshot 2026-12-10 185408" src="https://github.com/user-attachments/assets/3f1abca0-890f-4871-b85e-2621a18a6b70" />


## 4. Server and Routing

I created an Express server running on port 3000.

I used:
- `app.get()` to display the calculator form.
- `app.post()` to process the submitted data.
- `express.urlencoded()` to parse form data.
- `express.static()` to serve HTML and CSS files.

## 5. BMI Calculation and Validation

The application calculates BMI using the formula:

**BMI = Weight (kg) / Height² (m)**

The server validates that both values are present, finite numbers, and greater than zero.

BMI categories:
- Underweight: BMI below 18.5
- Normal weight: BMI from 18.5 to below 25
- Overweight: BMI from 25 to below 30
- Obese: BMI 30 or above

## 6. User Interface and Results

I created a responsive HTML form with CSS styling.

The background color changes depending on the BMI category:
- Green – Normal weight
- Blue - Underweight
- Orange – Overweight
- Red – Obese
- 
<img width="256" height="172" alt="Screenshot 2026-12-10 143412" src="https://github.com/user-attachments/assets/3a31e455-9ac5-45d8-9b0b-bf41bdfef30c" />

<img width="718" height="501" alt="Screenshot 2026-12-10 185743" src="https://github.com/user-attachments/assets/b4f6e1f1-4dec-49cc-870b-eba711e5bdc6" />

<img width="716" height="503" alt="Screenshot 2026-12-10 185817" src="https://github.com/user-attachments/assets/8097f78c-eefd-4d5d-9a0c-a79cace44482" />

<img width="713" height="499" alt="Screenshot 2026-12-10 185852" src="https://github.com/user-attachments/assets/ca413c1c-933e-4693-a8c5-26aafcd2821d" />

<img width="716" height="503" alt="Screenshot 2026-12-10 185912" src="https://github.com/user-attachments/assets/1b0f3ed7-9e62-4f89-9802-bc0d0dae6fcc" />

<img width="720" height="504" alt="Screenshot 2026-12-10 185940" src="https://github.com/user-attachments/assets/3f2a226b-e6c3-4e83-8809-9138a7d0faa5" />

## 7. Summary

During this assignment, I learned how to create a server using Node.js and Express, work with GET and POST requests, use middleware, process form data, validate user input, and calculate BMI.

This project helped me understand the fundamentals of server-side programming and HTTP request handling.
