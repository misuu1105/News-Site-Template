function addTextBoxes(textBoxes, containerId) {
    const container = document.getElementById(containerId);

    if (!container) {
        console.warn(`There is no container with the ${containerId} id`);
        return;
    }


    let html = '';

    textBoxes.forEach(textBox => {
        const inputType = textBox.includes('password') ? 'password' : 'text';
        textBox = textBox.at(0).toUpperCase() + textBox.slice(1); // capitalized the first letter and then add the rest of the string 

        html += `
            <div class="text-box">
                <input type="${inputType}" placeholder="${textBox}" />
            </div>
        `;
    });

    container.innerHTML += html;
}

function updateWelcomeMessage(containerId) {
    const container = document.getElementById(containerId);

    if (!container) {
        console.warn('There is no container for the welcome message');
        return;
    }

    let width = window.innerWidth;
    const welcomeMessage = document.querySelector('.welcome-message');

    if (width > 700) {
        if (!welcomeMessage) {
             container.innerHTML += `
                <div class="welcome-message">
                    <p>Your daily dose of global and local news, delivered right to your screen. Stay informed, stay empowered.</p>
                </div>
            `;
        }

        container.classList.remove('container');
        container.classList.add('container-with-message');
    } else if (welcomeMessage){
        welcomeMessage.remove();
        container.classList.remove('container-with-message');
        container.classList.add('container');
    }   
}

const containerId = 'container';
updateWelcomeMessage(containerId);
window.addEventListener('resize', () => updateWelcomeMessage(containerId));   

const registerTextBoxes = ['first name', 'last name', 'email', 'password', 'confirm password'];
addTextBoxes(registerTextBoxes, 'register-text-boxes');

