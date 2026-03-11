let ask = prompt("Are you wearing your school ID? (yes/no)");
let answer = ask.toLowerCase();

if (answer === "yes") {
  document.getElementById("idCheck").textContent = "Welcome to the event!";
} else {
  document.getElementById("idCheck").textContent = "Please show your ID.";
}

let studentAsk = prompt("Are you a student? (yes/no)");
let seniorAsk = prompt("Are you a senior citizen? (yes/no)");

let studentAns = studentAsk.toLowerCase();
let seniorAns = seniorAsk.toLowerCase();

if (studentAns === "yes" || seniorAns === "yes") {
  document.getElementById("fare").textContent = "You get a discounted fare!";
} else {
  document.getElementById("fare").textContent = "You will pay the regular fare";
}

let score = Number(prompt("What is your quiz score? (0-100)"));
let scoreMessage = "";

if (score < 0 || score > 100) {
  scoreMessage = "Invalid";
} else if (score >= 90) {
  scoreMessage = "Excellent";
} else if (score >= 75) {
  scoreMessage = "Good job";
} else if (score >= 60) {
  scoreMessage = "You passed";
} else {
  scoreMessage = "You need to review";
}

document.getElementById("quizScore").textContent = scoreMessage;

let choice = prompt("Choose a promo: A, B, or C").toUpperCase();
let promoMessage = "";

switch (choice) {
  case "A":
    promoMessage = "1GB for 1 day";
    break;
  case "B":
    promoMessage = "5GB for 7 days";
    break;
  case "C":
    promoMessage = "10GB for 30 days";
    break;
  default:
    promoMessage = "Invalid choice";
}

document.getElementById("promo").textContent = promoMessage;


let fullName = prompt("Enter your full name:");
let lowerName = fullName.toLowerCase();
let vowelCount = 0;

for (let i = 0; i < lowerName.length; i++) {
  if (
    lowerName[i] === "a" ||
    lowerName[i] === "e" ||
    lowerName[i] === "i" ||
    lowerName[i] === "o" ||
    lowerName[i] === "u"
  ) {
    vowelCount++;
  }
}
document.getElementById("vowelCount").textContent = Your name contains ${vowelCount} vowels.;


let username = prompt("Enter a username:");
let hasSpace = false;

for (let i = 0; i < username.length; i++) {
  if (username[i] === " ") {
    hasSpace = true;
    break;
  }
}

if (hasSpace) {
  document.getElementById("usernameValidation").textContent = "Username must not contain spaces.";
} else if (username.length < 6) {
  document.getElementById("usernameValidation").textContent = "Username must be at least 6 characters.";
} else {
  document.getElementById("usernameValidation").textContent = "Valid username.";
}


const correctPassword = "Grade9JS";
let attempts = 0;
let loginMessage = "";

while (attempts < 3) {
  let userPass = prompt("Enter your password:");
  if (userPass === correctPassword) {
    loginMessage = "Login successful.";
    break;
  } else {
    attempts++;
    if (attempts === 3) {
      loginMessage = "Account locked.";
    }
  }
}

document.getElementById("loginStatus").textContent = loginMessage;