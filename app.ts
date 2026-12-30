// =====================================
// 1. INTERFACES AND TYPES
// =====================================

interface Workshop {
    id: number;
    title: string;
    date: string;
    duration: string;
    mode: string;
    fee: number;
}

type RegistrationStatus =
    "pending" | "confirmed" | "cancelled";

interface Registration {
    id: number;
    fullName: string;
    email: string;
    phone: string;
    workshopId: number;
    experienceLevel: string;
    status: RegistrationStatus;
}


// =====================================
// 2. WORKSHOP DATA
// =====================================

const workshops: Workshop[] = [
    {
        id: 1,
        title: "Java Workshop",
        date: "2027-01-09",
        duration: "2 Days",
        mode: "Online",
        fee: 999
    },
    {
        id: 2,
        title: "Angular Workshop",
        date: "2027-01-16",
        duration: "2 Days",
        mode: "Offline",
        fee: 1499
    },
    {
        id: 3,
        title: "Python Workshop",
        date: "2027-01-23",
        duration: "3 Days",
        mode: "Online",
        fee: 1299
    },
    {
        id: 4,
        title: "Data Analytics Workshop",
        date: "2027-01-30",
        duration: "3 Days",
        mode: "Offline",
        fee: 1999
    }
];


// =====================================
// 3. REGISTRATION STORAGE
// =====================================

const registrations: Registration[] = [];

let nextRegistrationId: number = 1;


// =====================================
// 4. DISPLAY WORKSHOPS
// =====================================

function displayWorkshops(): void {

    const container =
        document.querySelector<HTMLDivElement>(
            "#workshopContainer"
        );

    if (!container) {
        console.error("Workshop container not found");
        return;
    }

    container.innerHTML = "";

    workshops.forEach((workshop: Workshop) => {

        const column = document.createElement("div");

        column.className = "col-md-6 col-lg-3";

        column.innerHTML = `
            <div class="card workshop-card h-100 shadow-sm">
                <div class="card-body">

                    <h5 class="card-title">
                        ${workshop.title}
                    </h5>

                    <p>
                        <strong>Date:</strong>
                        ${workshop.date}
                    </p>

                    <p>
                        <strong>Duration:</strong>
                        ${workshop.duration}
                    </p>

                    <p>
                        <strong>Mode:</strong>
                        ${workshop.mode}
                    </p>

                    <p>
                        <strong>Fee:</strong>
                        ₹${workshop.fee}
                    </p>

                    <a href="#register"
                       class="btn btn-primary">
                        Register Now
                    </a>

                </div>
            </div>
        `;

        container.appendChild(column);
    });
}


// =====================================
// 5. VALIDATION FUNCTIONS
// =====================================

function validateName(name: string): string {

    if (name.trim() === "") {
        return "Full name is required";
    }

    if (name.trim().length < 3) {
        return "Name must contain at least 3 characters";
    }

    return "";
}


function validateEmail(email: string): string {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.trim() === "") {
        return "Email is required";
    }

    if (!emailPattern.test(email.trim())) {
        return "Enter a valid email address";
    }

    return "";
}


function validatePhone(phone: string): string {

    const phonePattern = /^[0-9]{10}$/;

    if (phone.trim() === "") {
        return "Phone number is required";
    }

    if (!phonePattern.test(phone.trim())) {
        return "Phone number must contain exactly 10 digits";
    }

    return "";
}


function validateWorkshop(workshopId: string): string {

    if (workshopId === "") {
        return "Please select a workshop";
    }

    const selectedWorkshop = workshops.find(
        (workshop) =>
            workshop.id === Number(workshopId)
    );

    if (!selectedWorkshop) {
        return "Invalid workshop selected";
    }

    return "";
}


// =====================================
// 6. DUPLICATE REGISTRATION CHECK
// =====================================

function isDuplicateRegistration(
    email: string,
    workshopId: number
): boolean {

    return registrations.some(
        (registration) =>
            registration.email.toLowerCase() ===
                email.trim().toLowerCase() &&
            registration.workshopId === workshopId
    );
}


// =====================================
// 7. UPDATE REGISTRATION COUNT
// =====================================

function updateRegistrationCount(): void {

    const countElement =
        document.querySelector<HTMLElement>(
            "#registrationCount"
        );

    if (countElement) {
        countElement.textContent =
            registrations.length.toString();
    }
}


// =====================================
// 8. SHOW CONFIRMATION MESSAGE
// =====================================

function showConfirmation(
    message: string,
    isSuccess: boolean
): void {

    const confirmation =
        document.querySelector<HTMLDivElement>(
            "#confirmationMessage"
        );

    if (!confirmation) {
        return;
    }

    confirmation.className = isSuccess
        ? "alert alert-success mt-4"
        : "alert alert-danger mt-4";

    confirmation.textContent = message;
}


// =====================================
// 9. CLEAR VALIDATION MESSAGES
// =====================================

function clearValidationMessages(): void {

    const errorIds: string[] = [
        "nameError",
        "emailError",
        "phoneError",
        "workshopError"
    ];

    errorIds.forEach((id: string) => {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = "";
        }
    });
}


// =====================================
// 10. FORM SUBMISSION
// =====================================

const registrationForm =
    document.querySelector<HTMLFormElement>(
        "#registrationForm"
    );

registrationForm?.addEventListener(
    "submit",
    (event: Event): void => {

        event.preventDefault();

        const fullName =
            document.querySelector<HTMLInputElement>(
                "#fullName"
            );

        const email =
            document.querySelector<HTMLInputElement>(
                "#email"
            );

        const phone =
            document.querySelector<HTMLInputElement>(
                "#phone"
            );

        const workshop =
            document.querySelector<HTMLSelectElement>(
                "#workshop"
            );

        const experience =
            document.querySelector<HTMLSelectElement>(
                "#experience"
            );

        if (!fullName || !email || !phone || !workshop) {
            console.error("Form fields not found");
            return;
        }

        // Clear previous confirmation
        const confirmation =
            document.querySelector<HTMLDivElement>(
                "#confirmationMessage"
            );

        confirmation?.classList.add("d-none");

        // Validate inputs
        const nameError = validateName(fullName.value);
        const emailError = validateEmail(email.value);
        const phoneError = validatePhone(phone.value);
        const workshopError =
            validateWorkshop(workshop.value);

        // Display errors
        const errors: Record<string, string> = {
            nameError: nameError,
            emailError: emailError,
            phoneError: phoneError,
            workshopError: workshopError
        };

        Object.entries(errors).forEach(([id, message]) => {

            const element = document.getElementById(id);

            if (element) {
                element.textContent = message;
            }
        });

        // Stop if invalid
        if (
            nameError ||
            emailError ||
            phoneError ||
            workshopError
        ) {
            return;
        }

        const workshopId = Number(workshop.value);

        // Duplicate check
        if (
            isDuplicateRegistration(
                email.value,
                workshopId
            )
        ) {
            showConfirmation(
                "This email is already registered for the selected workshop.",
                false
            );

            return;
        }

        // Create registration
        const newRegistration: Registration = {
            id: nextRegistrationId++,
            fullName: fullName.value.trim(),
            email: email.value.trim(),
            phone: phone.value.trim(),
            workshopId: workshopId,
            experienceLevel:
                experience?.value || "Not Specified",
            status: "confirmed"
        };

        // Save registration
        registrations.push(newRegistration);

        // Update count
        updateRegistrationCount();

        // Find selected workshop
        const selectedWorkshop = workshops.find(
            (item) => item.id === workshopId
        );

        // Reset fields and errors
        registrationForm?.reset();

        // Show confirmation AFTER reset
        showConfirmation(
            `Registration Successful! ${newRegistration.fullName}, ` +
            `you have registered for ${selectedWorkshop?.title}.`,
            true
        );
    }
);


// =====================================
// 11. RESET BUTTON
// =====================================

registrationForm?.addEventListener(
    "reset",
    (): void => {

        clearValidationMessages();

        const confirmation =
            document.querySelector<HTMLDivElement>(
                "#confirmationMessage"
            );

        if (confirmation) {
            confirmation.className =
                "alert alert-success mt-4 d-none";

            confirmation.textContent = "";
        }
    }
);


// =====================================
// 12. INITIALIZE APPLICATION
// =====================================

displayWorkshops();
updateRegistrationCount();