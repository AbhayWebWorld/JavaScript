// Create a variable of type string and try to add a number to it//

let a = "Abhay"
let b = 6
console.log(a + b)

// Question 2//

console.log(typeof (a + b))

//Question 3//

const a1 = {
    name: "Abhay",
    section: 1,
    isPrincipal: false
}
// a1 = 45

//Question 4//
a1['friend'] = "Shamoon"
a1['friend'] = "Khala"
console.log(a1)

//Question 5//
const dict = {
    appreciate: "To admire someone for their good work",
    admire: "To respect someone for their good work",
    respect: "To look up to someone for their good work",
}

console.log(dict.respect)

//some other//

let age = 16;
age = 17;
console.log(age);

let x = 10;
let y = 20;

x = 30;
console.log(x +y);

const meaning = {
    appreciate: "To admire someone",
    brave: "Showing courage",
    ancient: "very old",
}
meaning.brave = "having courage";

console.log(meaning.brave);


const student = {
    name: "Abhay",
    marks :70
};

student.marks = 95;
student.name = "Rahul";
console.log(student.marks);
console.log(student.name);


//Difficult //
 const bacche = {
    name: "Abhay",
    age : 16,
    class : 9,
    school: "STS School",
 }

 console.log(bacche.age);
 console.log(bacche.school);


 //Question 6//
 const student1 ={
    name: "Abhay",
    Age: 16,
    marks: 75,
 }

 student1.marks= 95;
 student1.name = "Rahul";
 student1.Age = 17;
 console.table([student1.marks, student1.name, student1.Age]);
 console.log(typeof (student1.marks));


