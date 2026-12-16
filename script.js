console.log("1. Script loaded successfully.");

const menuButton = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-list');

console.log("2. Menu elements found:", menuButton, navList);

if (menuButton && navList) {
    menuButton.addEventListener('click', () => {
        console.log("Menu button clicked.");
        const isOpen = navList.classList.toggle('show');
        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.textContent = isOpen ? 'Close' : 'Menu';
    });
}

const contactForm = document.querySelector('#contact-form');
console.log("3. Form found:", contactForm);

if (contactForm) {
    const requiredFields = contactForm.querySelectorAll('[required]');
    const statusMessage = document.querySelector('#form-status');
    const submittedMessagesList = document.querySelector('#submitted-messages');

    // ========== Load previously saved messages from localStorage ==============================
    
    let savedMessages = JSON.parse(localStorage.getItem('submittedMessages')) || [];
    console.log("4. Loaded saved messages from localStorage:", savedMessages);

    const renderMessage = (msgObj) => {
        if (!submittedMessagesList) return;

        const listItem = document.createElement('li');

        const senderHeading = document.createElement('strong');
        senderHeading.textContent = msgObj.name;

        const messageText = document.createElement('p');
        messageText.textContent = msgObj.message;
        messageText.style.margin = '0';

        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.textContent = 'Remove';
        removeButton.classList.add('remove-message-btn');
        removeButton.addEventListener('click', () => {
            console.log("Removing message ID:", msgObj.id);
            listItem.remove();
            savedMessages = savedMessages.filter((item) => item.id !== msgObj.id);
            localStorage.setItem('submittedMessages', JSON.stringify(savedMessages));
        });

        listItem.appendChild(senderHeading);
        listItem.appendChild(messageText);
        listItem.appendChild(removeButton);
        submittedMessagesList.appendChild(listItem);
    };

    // =================== Render saved messages on page load =========================
    savedMessages.forEach((msg) => renderMessage(msg));

    const validateField = (field) => {
        const errorSpan = document.getElementById(field.getAttribute("aria-describedby"));
        const isEmpty = field.value.trim() === "";
        const isInvalidEmail = field.type === "email" && !field.validity.valid;

        if (isEmpty || isInvalidEmail) {
            field.classList.add("input-error");
            field.setAttribute("aria-invalid", "true");
            if (errorSpan) {
                errorSpan.textContent = isEmpty
                    ? "This field is required."
                    : "Please enter a valid email address.";
            }
            return false;
        }

        field.classList.remove("input-error");
        field.removeAttribute("aria-invalid");
        if (errorSpan) {
            errorSpan.textContent = "";
        }
        return true;
    };

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        console.log("5. Submit event triggered!");
        let allValid = true;

        requiredFields.forEach((field) => {
            if (!validateField(field)) {
                allValid = false;
            }
        });

        if (!allValid) {
            console.log("Validation failed — required fields missing.");
            if (statusMessage) {
                statusMessage.textContent = "You're missing some info! Please fill out all required fields.";
            }
            return;
        }

        const fullNameInput = document.querySelector('#full-name').value.trim();
        const displayNameInput = document.querySelector('#display-name').value.trim();

        const newMessage = {
            id: Date.now(),
            name: displayNameInput || fullNameInput,
            message: document.querySelector('#message').value.trim()
        };

        savedMessages.push(newMessage);
        localStorage.setItem('submittedMessages', JSON.stringify(savedMessages));
        console.log("6. Saved new message to localStorage:", newMessage);

        renderMessage(newMessage);

        if (statusMessage) {
            statusMessage.textContent = "Message sent! Thank you!";
        }
        contactForm.reset();
    });

    requiredFields.forEach((field) => {
        field.addEventListener("input", () => {
            if (field.classList.contains("input-error")) {
                validateField(field);
            }
        });
    });
}

// ===========Lightbox functionality for project page!=========================

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeLightboxButton = document.getElementById('close-lightbox');

if (lightbox) {
    document.querySelectorAll('.portfolio-list a').forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const img = link.querySelector('img');
            lightboxImage.src = img.src;
            lightboxImage.alt = img.alt;
            lightboxCaption.textContent = img.alt;
            lightbox.showModal();
        });
    });
    closeLightboxButton.addEventListener('click', () => {
        lightbox.close();
    });
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });
}