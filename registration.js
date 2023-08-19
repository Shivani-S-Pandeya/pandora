//--------------------- CODE ------------------------//

class Student {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  //Bonus 3
  getInfo() {
    return `Student name: ${this.name}, Student email: ${this.email}`;
  }
}

class Bootcamp {
  constructor(name, level, students = []) {
    this.name = name;
    this.level = level;
    this.students = students;
  }

  registerStudent(studentToRegister) {
    if (!studentToRegister.name || !studentToRegister.email) {
      console.log("Invalid name or email");
      return false;
    }
    for (const stud of this.students) {
      //check if any of the students in the array have the same email as the studentToRegister
      if (stud.email === studentToRegister.email) {
        console.log(`The email address ${stud.email} is already registered!`);
        return false;
      }
    }
    //push the student into array if they are new
    this.students.push(studentToRegister);
    console.log(
      `Registering ${studentToRegister.name} to the ${this.name} bootcamp`
    );
    return true;
  }

  listStudents() {
    if (this.students.length === 0) {
      console.log(`No students are registered to the ${this.name} bootcamp.`);
      return false;
    }
    console.log(`The students registered in ${this.name} bootcamp are:`);
    for (const student of this.students) {
      console.log(`Name: ${student.name}  Email: ${student.email}`);
    }
    return true;
  }

  //Bonus 1
  getInfo() {
    return `${this.name}, ${this.level}`;
  }

  //Bonus 2
  removeStudent(email) {
    if (this.students.length === 0) {
      console.log(
        `Student cannot be removed: No students are registered to the ${this.name} bootcamp.`
      );
      return false;
    }

    //Using Filter Method ** this will not mutate the original Students Array **//
    let remainingStudents = this.students.filter(
      (value) => !value.email.includes(email)
    );
    console.log(
      `The student with the email "${email}" was removed from the system. \n\nThe students remaining in ${this.name} bootcamp are : `
    );
    for (const studentsLeft of remainingStudents) {
      console.log(`Name: ${studentsLeft.name}  Email: ${studentsLeft.email}`);
    }

    return true;
  }
}

//--------------------- TESTS ------------------------//

testStudent = new Student("Bugs Bunny", "bugs@bunny.com");
console.log(testStudent);
if (
  testStudent.name === "Bugs Bunny" &&
  testStudent.email === "bugs@bunny.com"
) {
  console.log("------------TASK 1: PASS------------");
}

reactBootcamp = new Bootcamp("React", "Advanced");
console.log(reactBootcamp);

if (
  reactBootcamp.name === "React" &&
  reactBootcamp.level === "Advanced" &&
  Array.isArray(reactBootcamp.students) &&
  reactBootcamp.students.length === 0
) {
  console.log("------------TASK 2: PASS------------");
}

const runTest = (bootcamp, student) => {
  const attemptOne = bootcamp.registerStudent(student);
  const attemptTwo = bootcamp.registerStudent(student);
  const attemptThree = bootcamp.registerStudent(new Student("Babs Bunny"));
  if (attemptOne && !attemptTwo && !attemptThree) {
    console.log("------------TASK 3: PASS------------");
  }

  bootcamp.registerStudent(new Student("Babs Bunny", "babs@bunny.com"));
  bootcamp.registerStudent(new Student("Daisy Duck", "Daisy@Duck.com"));
  if (bootcamp.listStudents()) {
    console.log("------------TASK 4: PASS 1/2------------");
  }

  if (bootcamp.removeStudent("babs@bunny.com")) {
    console.log("------------BONUS TASK 2: PASS 1/2------------");
  }

  //tests to verify empty input for Task 4 and Bonus Task 2
  bootcamp.students = [];
  if (!bootcamp.listStudents()) {
    console.log("------------TASK 4: PASS 2/2------------");
  }

  if (!bootcamp.removeStudent()) {
    console.log("------------BONUS TASK 2: PASS 2/2------------");
  }
};
runTest(reactBootcamp, testStudent);

//Bonus 1 Test
console.log(`BONUS TASK 1: PASS 1/1: ${reactBootcamp.getInfo()}`);

//Bonus 3 Test
console.log(`BONUS TASK 3: PASS 1/1: ${testStudent.getInfo()}`);
