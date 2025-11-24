"use strict";
class OnlineCourse {
    constructor(name, duration) {
        this.name = name;
        this.duration = duration;
        this.students = [];
    }
    registerStudent(student) { if (!this.isStudentRegistered(student))
        this.students.push(student); }
    isStudentRegistered(student) { return this.students.includes(student); }
}
class CourseManager {
    constructor() {
        this.courses = [];
    }
    addCourse(c) { this.courses.push(c); }
    removeCourse(name) { this.courses = this.courses.filter(c => c.name !== name); }
    findCourse(name) { return this.courses.find(c => c.name === name); }
    list() { console.log(this.courses); }
}
const cm = new CourseManager();
const ts = new OnlineCourse("TypeScript", 40);
const js = new OnlineCourse("JavaScript", 35);
cm.addCourse(ts);
cm.addCourse(js);
ts.registerStudent("Egor");
js.registerStudent("Mark");
cm.list();
