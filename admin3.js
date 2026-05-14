document.getElementById('user-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission

    // Get form values
    const name = document.getElementById('user-name').value;
    const email = document.getElementById('user-email').value;
    const contact = document.getElementById('user-contact').value;
    const membershipStart = document.getElementById('membership-start').value;
    const membershipFinish = document.getElementById('membership-finish').value;

    // Create a new user entry
    const userEntry = document.createElement('div');
    userEntry.classList.add('user-item');
    userEntry.innerHTML = `
        <strong>Name:</strong> ${name} <br>
        <strong>Email:</strong> ${email} <br>
        <strong>Contact:</strong> ${contact} <br>
        <strong>Membership Start:</strong> ${membershipStart} <br>
        <strong>Membership Finish:</strong> ${membershipFinish}
    `;

    // Append the new user entry to the user list
    document.getElementById('user-list').appendChild(userEntry);

    // Clear the form fields
    document.getElementById('user-form').reset();
});