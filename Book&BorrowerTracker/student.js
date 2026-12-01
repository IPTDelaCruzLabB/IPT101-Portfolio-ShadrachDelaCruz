const student = {
    name: "Shadrach Vincent D. Dela Cruz",
    studentID: "2026-6753",
    course: "BSIT",
    yearLevel: 2,

    getStudentInfo: function() {
        return `${this.name} (ID: ${this.studentID}) - ${this.course}, Year ${this.yearLevel}`;
    }
};

export { student };