// Q3. Check Age
// checkAge() resolves with "You can vote" for age 18 or above,
// otherwise rejects with "You cannot vote".

function checkAge(age) {
    return new Promise(function (resolve, reject) {
        if (age >= 18) {
            resolve("You can vote");
        } else {
            reject("You cannot vote");
        }
    });
}

checkAge(20)
    .then(function (message) {
        console.log("Age 20:", message);
    })
    .catch(function (error) {
        console.log("Age 20:", error);
    });

checkAge(15)
    .then(function (message) {
        console.log("Age 15:", message);
    })
    .catch(function (error) {
        console.log("Age 15:", error);
    });
