//1

// let questions = ["5 * 7 = 78? (yes/no)"," 3 * 6 = 46? (yes/no)","5 * 8 = 63? (yes/no)"," 8 * 3 = 87? (yes/no)","4 * 7 = 53? (yes/no)"];
// let score = [];
// let output = "";
// for (let i = 0; i < questions.length; i++) {
//     let answer = prompt(questions[i]);

//2

//     if (answer == "no") {
//         score[i] = 1;
//     }
//     else {
//         score[i] = 0;
//     }
// }
// for (let i = 0; i < score.length; i++) {
//     output += score[i] + " ";
// }
// alert(output);

// let fullName = prompt("Enter your full name:");
// let characters = ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
// for (let i = 0; i < characters.length; i++) {
//     let pos = fullName.indexOf(characters[i]);
//     if (pos != -1) {
//         alert("Your input contains invalid characters.");
//         break;
//     } 

// }

//3

// let url = "http://www.ufa.com.ua/utilites/hdd/out.php?sort=2";
// alert("URL: " + url);

// let protocolPos = url.indexOf("://") + 1;
// let protocol = url.slice(0, protocolPos);
// alert("Protocol: " + protocol);

// let hostPos = url.indexOf("/", protocolPos + 2);
// let host = url.slice(protocolPos + 2, hostPos);
// alert("Host: " + host);

// let pathPos = url.lastIndexOf("/") + 1;
// let path = url.slice(hostPos, pathPos);
// alert("Path: " + path);

// let filePos = url.indexOf("?", pathPos);
// let fileName = url.slice(pathPos, filePos);
// alert("File name: " + fileName);

// let queryString = url.slice(filePos + 1);
// alert("Query string: " + queryString);