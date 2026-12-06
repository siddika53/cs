// index.js
const unusedVariable = "This variable is never used"; // UNUSED_DECL issue

function testSecurity() {
    let password = "admin"; // Unused local variable
    console.log("Running security check");
}