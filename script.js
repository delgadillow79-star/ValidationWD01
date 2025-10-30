const usernameRegex = /^[a-zA-Z0-9_-]{3,16}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const phoneNumberRegex = /^\+?(\d{1,3})?[-.\s]?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/; 



console.log(usernameRegex.test('usuario')); 

console.log(emailRegex.test('usuario@wd.com'));


console.log(phoneNumberRegex.test('123-456-7890'));    

console.log(phoneNumberRegex.test('555-0123'));   
console.log(passwordRegex.test('MiContrasena1'));  

console.log(passwordRegex.test('short'));       