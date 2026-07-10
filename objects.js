let students = [
    {
        name: "Velma",
        age: 25,
        grade: "A"

    } ,  
    {
        name: "Brian",
        age: 23,
        grade: "B" 
    },
    {
        name: "Aisha",
        age: 24,
        grade: "A"  
    }
];

for (let student of students) {
    console.log(student.name + " grade: " + student.grade);
}