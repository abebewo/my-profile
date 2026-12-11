```javascript
function followUser() {
    const button = document.querySelector(".primary-btn");

    if (button.innerText === "Follow") {
        button.innerText = "Following";
    } else {
        button.innerText = "Follow";
    }
}

function messageUser() {
    alert("Message feature will be added later.");
}

function editProfile() {
    alert("Profile editing feature will be added later.");
}

