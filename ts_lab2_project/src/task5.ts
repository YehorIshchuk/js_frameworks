interface Course {
  name:string;
  duration:number;
  students:string[];
}

class OnlineCourse implements Course {
  students:string[]=[];
  constructor(public name:string, public duration:number){}
  registerStudent(student:string){ if(!this.isStudentRegistered(student)) this.students.push(student); }
  isStudentRegistered(student:string){ return this.students.includes(student); }
}

class CourseManager {
  private courses:Course[]=[];
  addCourse(c:Course){ this.courses.push(c); }
  removeCourse(name:string){ this.courses=this.courses.filter(c=>c.name!==name); }
  findCourse(name:string){ return this.courses.find(c=>c.name===name); }
  list(){ console.log(this.courses); }
}

const cm=new CourseManager();
const ts=new OnlineCourse("TypeScript",40);
const js=new OnlineCourse("JavaScript",35);

cm.addCourse(ts);
cm.addCourse(js);
ts.registerStudent("Egor");
js.registerStudent("Mark");
cm.list();
