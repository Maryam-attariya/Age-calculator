function age() {
    let dob = document.getElementById("birthYear").value;
    let birthYear = new Date(dob);
    let currentYear = new Date().getFullYear();
    let userYear = birthYear.getFullYear();
    let totalYear = currentYear - userYear;
    let answer = document.getElementById("answer").innerText = (`Your age is ${totalYear}`);
}