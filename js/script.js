/*=========================================
 MIT PATHFINDER
 Version 1.0
=========================================*/

// =====================
// ELEMENTS
// =====================

const loader = document.getElementById("loader");
const loginPage = document.getElementById("loginPage");
const app = document.getElementById("app");
const loginBtn = document.getElementById("loginBtn");

const greetingTitle = document.querySelector("header h2");

// =====================
// LOADER
// =====================

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.pointerEvents = "none";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }, 2800);

});

// =====================
// GREETING
// =====================

function updateGreeting() {

    const hour = new Date().getHours();

    let greeting = "";

    if (hour < 12) {

        greeting = "Good Morning";

    }

    else if (hour < 17) {

        greeting = "Good Afternoon";

    }

    else {

        greeting = "Good Evening";

    }

    greetingTitle.innerHTML = `${greeting}, Blessing 👋`;

}

updateGreeting();

// =====================
// LOGIN
// =====================

loginBtn.addEventListener("click", () => {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {

        alert("Please enter your email and password.");

        return;

    }

    loginPage.style.display = "none";

    const savedProfile =
        localStorage.getItem("mitPathfinderProfile");

    /* -----------------------------------------
       FIRST-TIME USER
    ----------------------------------------- */

    if (!savedProfile) {

        showSetup();

        return;

    }


    /* -----------------------------------------
       RETURNING USER
    ----------------------------------------- */

    try {

        const profile =
            JSON.parse(savedProfile);

        app.style.display = "flex";

        updateDashboardWithProfile(profile);


        /* -----------------------------------------
           CHECK TODAY'S CHECK-IN
        ----------------------------------------- */

        if (
            typeof hasCompletedTodayCheckin === "function" &&
            !hasCompletedTodayCheckin()
        ) {

            setTimeout(() => {

                openDailyCheckin();

            }, 400);

        }


    } catch (error) {

        console.error(
            "Could not load saved profile:",
            error
        );

        showSetup();

    }

});

// =====================
// CARD ANIMATION
// =====================

const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        card.style.transition = "0.6s";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, 200 * index);

});

// =====================
// LIVE CLOCK
// =====================

function updateClock() {

    const now = new Date();

    const options = {

        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"

    };

    const date = now.toLocaleDateString("en-GB", options);

    document.title = `MIT Pathfinder • ${date}`;

}

updateClock();

// =====================
// MOTIVATIONAL MESSAGES
// =====================

const messages = [

    "Every lesson mastered today brings you closer to MIT.",

    "Consistency beats perfection.",

    "One hour of focused study today is an investment in your future.",

    "Great software engineers are built one project at a time.",

    "Discipline today creates opportunities tomorrow."

];

const coachText = document.querySelector(".coach p");

let currentMessage = 0;

setInterval(() => {

    currentMessage++;

    if (currentMessage >= messages.length) {

        currentMessage = 0;

    }

    coachText.style.opacity = "0";

    setTimeout(() => {

        coachText.innerText = messages[currentMessage];

        coachText.style.opacity = "1";

    }, 400);

}, 7000);

// =====================
// FUTURE FEATURES
// =====================

// Daily Check-In
// AI Coach
// Database
// Notifications
// Study Verification
// Analytics
// MIT Readiness

/* =========================================
   FIRST-TIME SETUP WIZARD
========================================= */

const setupPage = document.getElementById("setupPage");
const setupSections = document.querySelectorAll(".setup-section");
const setupNext = document.getElementById("setupNext");
const setupBack = document.getElementById("setupBack");
const setupProgress = document.getElementById("setupProgress");
const setupStep = document.getElementById("setupStep");
const setupTitle = document.getElementById("setupTitle");
const setupDescription = document.getElementById("setupDescription");
const setupSummary = document.getElementById("setupSummary");

let currentSetupStep = 1;

const totalSetupSteps = 5;


/* =========================================
   SETUP STEP INFORMATION
========================================= */

const setupInfo = {

    1: {
        title: "Welcome to MIT Pathfinder 🎓",
        description:
            "Let's build your personal roadmap toward your goals."
    },

    2: {
        title: "Your academic mission 🎯",
        description:
            "Tell Pathfinder where you're heading."
    },

    3: {
        title: "Your study routine 📚",
        description:
            "We'll use this information to create realistic study plans."
    },

    4: {
        title: "Your KCSE mission 🏆",
        description:
            "Let's establish the academic target you're working toward."
    },

    5: {
        title: "Your mission is ready 🚀",
        description:
            "Review your information before beginning your journey."
    }

};


/* =========================================
   SHOW SETUP
========================================= */

function showSetup() {

    if (!setupPage) return;

    setupPage.style.display = "flex";

    loginPage.style.display = "none";

    app.style.display = "none";

    currentSetupStep = 1;

    showSetupStep(currentSetupStep);

}


/* =========================================
   SHOW CURRENT STEP
========================================= */

function showSetupStep(step) {

    setupSections.forEach(section => {

        section.classList.remove("active");

        if (
            Number(section.dataset.step) === step
        ) {

            section.classList.add("active");

        }

    });


    const info = setupInfo[step];

    setupTitle.textContent = info.title;

    setupDescription.textContent = info.description;

    setupStep.textContent =
        `Step ${step} of ${totalSetupSteps}`;


    const progress =
        (step / totalSetupSteps) * 100;

    setupProgress.style.width =
        `${progress}%`;


    if (step === 1) {

        setupBack.style.visibility = "hidden";

    } else {

        setupBack.style.visibility = "visible";

    }


    if (step === totalSetupSteps) {

        setupNext.textContent =
            "🚀 Begin My Journey";

        generateSetupSummary();

    } else {

        setupNext.textContent =
            "Continue →";

    }

}


/* =========================================
   VALIDATE STEP
========================================= */

function validateSetupStep(step) {

    if (step === 1) {

        const name =
            document.getElementById("setupName").value.trim();

        const userClass =
            document.getElementById("setupClass").value;

        if (!name) {

            alert("Please enter your name.");

            return false;

        }

        if (!userClass) {

            alert("Please select your current class.");

            return false;

        }

    }


    if (step === 2) {

        const university =
            document.getElementById("setupUniversity").value.trim();

        const degree =
            document.getElementById("setupDegree").value.trim();

        const career =
            document.getElementById("setupCareer").value.trim();

        if (!university) {

            alert("Please enter your target university.");

            return false;

        }

        if (!degree) {

            alert("Please enter your intended degree.");

            return false;

        }

        if (!career) {

            alert("Please enter your dream career.");

            return false;

        }

    }


    if (step === 3) {

        const weekday =
            document.getElementById("weekdayHours").value;

        const weekend =
            document.getElementById("weekendHours").value;

        const wake =
            document.getElementById("wakeTime").value;

        const sleep =
            document.getElementById("sleepTime").value;


        if (!weekday) {

            alert("Please enter your weekday study hours.");

            return false;

        }

        if (!weekend) {

            alert("Please enter your weekend study hours.");

            return false;

        }

        if (!wake) {

            alert("Please select your usual wake-up time.");

            return false;

        }

        if (!sleep) {

            alert("Please select your usual sleep time.");

            return false;

        }

    }


    if (step === 4) {

        const kcseDate =
            document.getElementById("kcseDate").value;

        const grade =
            document.getElementById("targetGrade").value;


        if (!kcseDate) {

            alert("Please enter your KCSE examination date.");

            return false;

        }

        if (!grade) {

            alert("Please select your target grade.");

            return false;

        }

    }


    return true;

}


/* =========================================
   NEXT BUTTON
========================================= */

setupNext.addEventListener("click", () => {

    if (currentSetupStep < totalSetupSteps) {

        if (!validateSetupStep(currentSetupStep)) {

            return;

        }

        currentSetupStep++;

        showSetupStep(currentSetupStep);

        return;

    }


    finishSetup();

});


/* =========================================
   BACK BUTTON
========================================= */

setupBack.addEventListener("click", () => {

    if (currentSetupStep > 1) {

        currentSetupStep--;

        showSetupStep(currentSetupStep);

    }

});


/* =========================================
   GENERATE SUMMARY
========================================= */

function generateSetupSummary() {

    const name =
        document.getElementById("setupName").value.trim();

    const userClass =
        document.getElementById("setupClass").value;

    const university =
        document.getElementById("setupUniversity").value.trim();

    const degree =
        document.getElementById("setupDegree").value.trim();

    const career =
        document.getElementById("setupCareer").value.trim();

    const weekday =
        document.getElementById("weekdayHours").value;

    const weekend =
        document.getElementById("weekendHours").value;

    const kcseDate =
        document.getElementById("kcseDate").value;

    const grade =
        document.getElementById("targetGrade").value;


    setupSummary.innerHTML = `

        <div class="summary-item">

            <span class="summary-label">
                Name
            </span>

            <span class="summary-value">
                ${escapeHTML(name)}
            </span>

        </div>


        <div class="summary-item">

            <span class="summary-label">
                Class
            </span>

            <span class="summary-value">
                ${escapeHTML(userClass)}
            </span>

        </div>


        <div class="summary-item">

            <span class="summary-label">
                University
            </span>

            <span class="summary-value">
                ${escapeHTML(university)}
            </span>

        </div>


        <div class="summary-item">

            <span class="summary-label">
                Degree
            </span>

            <span class="summary-value">
                ${escapeHTML(degree)}
            </span>

        </div>


        <div class="summary-item">

            <span class="summary-label">
                Career
            </span>

            <span class="summary-value">
                ${escapeHTML(career)}
            </span>

        </div>


        <div class="summary-item">

            <span class="summary-label">
                Weekday study
            </span>

            <span class="summary-value">
                ${escapeHTML(weekday)} hours
            </span>

        </div>


        <div class="summary-item">

            <span class="summary-label">
                Weekend study
            </span>

            <span class="summary-value">
                ${escapeHTML(weekend)} hours
            </span>

        </div>


        <div class="summary-item">

            <span class="summary-label">
                Target grade
            </span>

            <span class="summary-value">
                ${escapeHTML(grade)}
            </span>

        </div>

    `;

}


/* =========================================
   SAVE PROFILE
========================================= */

function saveUserProfile() {

    const profile = {

        name:
            document.getElementById("setupName").value.trim(),

        userClass:
            document.getElementById("setupClass").value,

        university:
            document.getElementById("setupUniversity").value.trim(),

        degree:
            document.getElementById("setupDegree").value.trim(),

        career:
            document.getElementById("setupCareer").value.trim(),

        weekdayHours:
            document.getElementById("weekdayHours").value,

        weekendHours:
            document.getElementById("weekendHours").value,

        wakeTime:
            document.getElementById("wakeTime").value,

        sleepTime:
            document.getElementById("sleepTime").value,

        kcseDate:
            document.getElementById("kcseDate").value,

        targetGrade:
            document.getElementById("targetGrade").value,

        setupCompleted: true,

        createdAt:
            new Date().toISOString()

    };


    localStorage.setItem(
        "mitPathfinderProfile",
        JSON.stringify(profile)
    );


    return profile;

}


/* =========================================
   FINISH SETUP
========================================= */

function finishSetup() {

    if (!validateSetupStep(4)) {

        currentSetupStep = 4;

        showSetupStep(4);

        return;

    }


    const profile = saveUserProfile();


    setupPage.style.opacity = "0";


    setTimeout(() => {

        setupPage.style.display = "none";

        setupPage.style.opacity = "1";

        app.style.display = "flex";

        updateDashboardWithProfile(profile);

    }, 400);

}


/* =========================================
   PERSONALIZE DASHBOARD
========================================= */

function updateDashboardWithProfile(profile) {

    if (!profile) return;


    if (greetingTitle) {

        const hour = new Date().getHours();

        let greeting;

        if (hour < 12) {

            greeting = "Good Morning";

        } else if (hour < 17) {

            greeting = "Good Afternoon";

        } else {

            greeting = "Good Evening";

        }

        greetingTitle.textContent =
            `${greeting}, ${profile.name} 👋`;

    }


    const coach =
        document.querySelector(".coach p");


    if (coach) {

        coach.textContent =
            `Welcome, ${profile.name}. Your journey toward ${profile.university} begins today. Every verified study session is another step toward becoming a ${profile.career}.`;

    }

}


/* =========================================
   CHECK FIRST VISIT
========================================= */

function checkFirstVisit() {

    const savedProfile =
        localStorage.getItem("mitPathfinderProfile");


    if (savedProfile) {

        try {

            const profile =
                JSON.parse(savedProfile);

            updateDashboardWithProfile(profile);

        } catch (error) {

            console.error(
                "Could not load saved profile.",
                error
            );

        }

    }

}


/* =========================================
   SAFE TEXT
========================================= */

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================
   STARTUP
========================================= */

checkFirstVisit();

/* =========================================
   DAILY CHECK-IN SYSTEM
========================================= */

const dailyCheckinPage =
    document.getElementById("dailyCheckinPage");

const checkinDate =
    document.getElementById("checkinDate");

const checkinGreeting =
    document.getElementById("checkinGreeting");

const energyLevel =
    document.getElementById("energyLevel");

const energyValue =
    document.getElementById("energyValue");

const sleepHours =
    document.getElementById("sleepHours");

const studyHoursToday =
    document.getElementById("studyHoursToday");

const dailyGoal =
    document.getElementById("dailyGoal");

const yesterdayDifficulty =
    document.getElementById("yesterdayDifficulty");

const completeCheckinBtn =
    document.getElementById("completeCheckinBtn");

const moodOptions =
    document.querySelectorAll(".mood-option");

const subjectOptions =
    document.querySelectorAll(".subject-option");


let selectedMood = "";

let selectedSubjects = [];


/* =========================================
   GET TODAY'S DATE
========================================= */

function getTodayKey() {

    const today = new Date();

    const year = today.getFullYear();

    const month =
        String(today.getMonth() + 1).padStart(2, "0");

    const day =
        String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


/* =========================================
   DISPLAY DATE
========================================= */

function displayCheckinDate() {

    if (!checkinDate) return;

    const today = new Date();

    checkinDate.textContent =
        today.toLocaleDateString(
            undefined,
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );

}


/* =========================================
   DISPLAY GREETING
========================================= */

function displayCheckinGreeting() {

    if (!checkinGreeting) return;

    const profileData =
        localStorage.getItem(
            "mitPathfinderProfile"
        );

    let name = "Student";

    if (profileData) {

        try {

            const profile =
                JSON.parse(profileData);

            if (profile.name) {

                name = profile.name;

            }

        } catch (error) {

            console.error(
                "Could not read profile."
            );

        }

    }


    const hour =
        new Date().getHours();

    let greeting;

    if (hour < 12) {

        greeting = "Good morning";

    } else if (hour < 17) {

        greeting = "Good afternoon";

    } else {

        greeting = "Good evening";

    }


    checkinGreeting.textContent =
        `${greeting}, ${name}! 👋`;

}


/* =========================================
   ENERGY SLIDER
========================================= */

if (energyLevel) {

    energyLevel.addEventListener(
        "input",
        () => {

            energyValue.textContent =
                `${energyLevel.value} / 10`;

        }
    );

}


/* =========================================
   MOOD SELECTION
========================================= */

moodOptions.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            moodOptions.forEach(
                option =>
                    option.classList.remove(
                        "selected"
                    )
            );

            button.classList.add(
                "selected"
            );

            selectedMood =
                button.dataset.mood;

        }
    );

});


/* =========================================
   SUBJECT SELECTION
========================================= */

subjectOptions.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            const subject =
                button.dataset.subject;


            if (
                selectedSubjects.includes(subject)
            ) {

                selectedSubjects =
                    selectedSubjects.filter(
                        item =>
                            item !== subject
                    );

                button.classList.remove(
                    "selected"
                );

            } else {

                selectedSubjects.push(
                    subject
                );

                button.classList.add(
                    "selected"
                );

            }

        }
    );

});


/* =========================================
   VALIDATE CHECK-IN
========================================= */

function validateDailyCheckin() {

    if (!selectedMood) {

        alert(
            "Please choose how you're feeling today."
        );

        return false;

    }


    if (!sleepHours.value) {

        alert(
            "Please enter how many hours you slept."
        );

        sleepHours.focus();

        return false;

    }


    if (
        selectedSubjects.length === 0
    ) {

        alert(
            "Please choose at least one subject to study today."
        );

        return false;

    }


    if (!studyHoursToday.value) {

        alert(
            "Please select your planned study time."
        );

        studyHoursToday.focus();

        return false;

    }


    if (!dailyGoal.value.trim()) {

        alert(
            "Please enter your most important academic goal for today."
        );

        dailyGoal.focus();

        return false;

    }


    return true;

}


/* =========================================
   SAVE DAILY CHECK-IN
========================================= */

function saveDailyCheckin() {

    const today =
        getTodayKey();


    const checkin = {

        date: today,

        mood:
            selectedMood,

        energy:
            Number(energyLevel.value),

        sleepHours:
            Number(sleepHours.value),

        subjects:
            [...selectedSubjects],

        plannedStudyHours:
            studyHoursToday.value,

        dailyGoal:
            dailyGoal.value.trim(),

        yesterdayDifficulty:
            yesterdayDifficulty.value.trim(),

        completedAt:
            new Date().toISOString()

    };


    localStorage.setItem(
        `mitPathfinderCheckin_${today}`,
        JSON.stringify(checkin)
    );


    return checkin;

}


/* =========================================
   CHECK WHETHER TODAY IS COMPLETE
========================================= */

function hasCompletedTodayCheckin() {

    const today =
        getTodayKey();

    return Boolean(
        localStorage.getItem(
            `mitPathfinderCheckin_${today}`
        )
    );

}


/* =========================================
   OPEN DAILY CHECK-IN
========================================= */

function openDailyCheckin() {

    if (!dailyCheckinPage) return;


    displayCheckinDate();

    displayCheckinGreeting();


    dailyCheckinPage.style.display =
        "flex";


    if (typeof app !== "undefined") {

        app.style.display =
            "none";

    }

}


/* =========================================
   CLOSE DAILY CHECK-IN
========================================= */

function closeDailyCheckin() {

    if (!dailyCheckinPage) return;


    dailyCheckinPage.style.display =
        "none";


    if (typeof app !== "undefined") {

        app.style.display =
            "flex";

    }

}


/* =========================================
   COMPLETE CHECK-IN
========================================= */

if (completeCheckinBtn) {

    completeCheckinBtn.addEventListener(
        "click",
        () => {

            if (
                !validateDailyCheckin()
            ) {

                return;

            }


            const checkin =
                saveDailyCheckin();


            closeDailyCheckin();


            showDailyMission(checkin);

        }
    );

}


/* =========================================
   DAILY MISSION
========================================= */

function showDailyMission(checkin) {

    const missionPage =
        document.getElementById("missionControlPage");

    if (!missionPage) {

        console.error(
            "Mission Control page was not found."
        );

        return;

    }


    /* -----------------------------------------
       BASIC INFORMATION
    ----------------------------------------- */

    const name =
        getUserName();

    const today =
        new Date();


    document.getElementById(
        "missionGreeting"
    ).textContent =
        `${name}'s Mission Control 🚀`;


    document.getElementById(
        "missionDate"
    ).textContent =
        today.toLocaleDateString(
            undefined,
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );


    /* -----------------------------------------
       STATS
    ----------------------------------------- */

    document.getElementById(
        "missionStudyHours"
    ).textContent =
        `${checkin.plannedStudyHours} hour(s)`;


    document.getElementById(
        "missionSubjectCount"
    ).textContent =
        checkin.subjects.length;


    document.getElementById(
        "missionEnergy"
    ).textContent =
        `${checkin.energy} / 10`;


    document.getElementById(
        "missionSleep"
    ).textContent =
        `${checkin.sleepHours} hrs`;


    /* -----------------------------------------
       MAIN GOAL
    ----------------------------------------- */

    document.getElementById(
        "missionGoal"
    ).textContent =
        checkin.dailyGoal;


    /* -----------------------------------------
       MOTIVATION
    ----------------------------------------- */

    let motivationTitle =
        "One step at a time.";

    let motivationText =
        "You don't need a perfect day. You need a productive one.";


    if (checkin.energy <= 3) {

        motivationTitle =
            "Protect your energy today. 🌱";

        motivationText =
            "A lower-energy day doesn't mean a wasted day. Focus on steady progress and meaningful work.";

    } else if (checkin.energy >= 8) {

        motivationTitle =
            "You've got strong energy today. 🔥";

        motivationText =
            "Use that momentum wisely. Start with your most important subject while your focus is high.";

    }


    if (checkin.mood === "Stressed") {

        motivationTitle =
            "Breathe. Then take the next step. 💙";

        motivationText =
            "You don't have to solve everything at once. Focus on one subject, one topic, and one session.";

    }


    if (checkin.mood === "Tired") {

        motivationTitle =
            "Progress still counts on tired days. 🌱";

        motivationText =
            "Keep today's sessions focused and manageable. Consistency matters more than perfection.";

    }


    document.getElementById(
        "missionMotivationTitle"
    ).textContent =
        motivationTitle;


    document.getElementById(
        "missionMotivationText"
    ).textContent =
        motivationText;


    /* -----------------------------------------
       SUBJECT LIST
    ----------------------------------------- */

    const subjectContainer =
        document.getElementById(
            "missionSubjects"
        );


    subjectContainer.innerHTML = "";


    const subjectIcons = {

        "Math": "📐",

        "English": "📖",

        "Kiswahili": "📝",

        "Biology": "🧬",

        "Chemistry": "🧪",

        "Physics": "⚡",

        "CRE": "📜",

        "Computer Studies": "💻"

    };


    checkin.subjects.forEach(
        (subject, index) => {

            const card =
                document.createElement("div");

            card.className =
                "mission-subject-card";


            card.innerHTML = `

                <div class="mission-subject-icon">
                    ${subjectIcons[subject] || "📚"}
                </div>

                <div class="mission-subject-info">

                    <strong>
                        ${subject}
                    </strong>

                    <span>
                        Study session ${index + 1}
                    </span>

                </div>

                <button
                    type="button"
                    class="mission-session-btn"
                    data-subject="${subject}"
                >
                    Start Session
                </button>

            `;


            subjectContainer.appendChild(card);

        }
    );


    /* -----------------------------------------
       PROGRESS
    ----------------------------------------- */

    document.getElementById(
        "missionProgressText"
    ).textContent =
        `0 of ${checkin.subjects.length} completed`;


    document.getElementById(
        "missionFocusScore"
    ).textContent =
        "0%";


    /* -----------------------------------------
       START SESSION BUTTONS
    ----------------------------------------- */

    const sessionButtons =
        document.querySelectorAll(
            ".mission-session-btn"
        );


    sessionButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const subject =
                    button.dataset.subject;

                startStudySession(
                    subject,
                    checkin
                );

            }
        );

    });


    /* -----------------------------------------
       SHOW MISSION CONTROL
    ----------------------------------------- */

    if (typeof app !== "undefined") {

        app.style.display =
            "none";

    }


    if (dailyCheckinPage) {

        dailyCheckinPage.style.display =
            "none";

    }


    missionPage.style.display =
        "flex";

}

function startStudySession(subject, checkin) {

    const studySessionPage =
        document.getElementById("studySessionPage");

    if (!studySessionPage) {

        console.error(
            "Study Session page was not found."
        );

        return;

    }


    /* -----------------------------------------
       SUBJECT INFORMATION
    ----------------------------------------- */

    const subjectIcons = {

        "Math": "📐",
        "English": "📖",
        "Kiswahili": "📝",
        "Biology": "🧬",
        "Chemistry": "🧪",
        "Physics": "⚡",
        "CRE": "📜",
        "Computer Studies": "💻"

    };


    document.getElementById(
        "sessionSubject"
    ).textContent = subject;


    document.getElementById(
        "sessionSubjectIcon"
    ).textContent =
        subjectIcons[subject] || "📚";


    /* -----------------------------------------
       RESET SESSION
    ----------------------------------------- */

    document.getElementById(
        "sessionTopic"
    ).value = "";


    document.getElementById(
        "sessionMinutes"
    ).value = "";


    document.getElementById(
        "studyTimer"
    ).textContent = "00:00";


    document.getElementById(
        "timerStatus"
    ).textContent =
        "Ready when you are.";


    document.getElementById(
        "startStudyBtn"
    ).disabled = false;


    document.getElementById(
        "finishStudyBtn"
    ).disabled = true;


    document.getElementById(
        "verificationTopic"
    ).textContent =
        "your topic";


    /* -----------------------------------------
       STORE CURRENT SESSION
    ----------------------------------------- */

    window.currentStudySession = {

        subject: subject,

        checkin: checkin,

        started: false,

        timer: null,

        elapsedSeconds: 0,

        plannedMinutes: 0

    };


    /* -----------------------------------------
       SHOW STUDY SESSION
    ----------------------------------------- */

    if (typeof app !== "undefined") {

        app.style.display = "none";

    }


    const missionPage =
        document.getElementById(
            "missionControlPage"
        );

    if (missionPage) {

        missionPage.style.display =
            "none";

    }


    studySessionPage.style.display =
        "flex";

}

/* =========================================
   STUDY SESSION CONTROLS
========================================= */

const startStudyBtn =
    document.getElementById("startStudyBtn");

const finishStudyBtn =
    document.getElementById("finishStudyBtn");

const sessionTopic =
    document.getElementById("sessionTopic");

const sessionMinutes =
    document.getElementById("sessionMinutes");

const studyTimer =
    document.getElementById("studyTimer");

const timerStatus =
    document.getElementById("timerStatus");

const verificationTopic =
    document.getElementById("verificationTopic");

const backToMissionBtn =
    document.getElementById("backToMissionBtn");


/* =========================================
   TOPIC INPUT
========================================= */

if (sessionTopic) {

    sessionTopic.addEventListener(
        "input",
        () => {

            if (verificationTopic) {

                verificationTopic.textContent =
                    sessionTopic.value.trim() ||
                    "your topic";

            }

        }
    );

}


/* =========================================
   START STUDY SESSION
========================================= */

if (startStudyBtn) {

    startStudyBtn.addEventListener(
        "click",
        () => {

            const topic =
                sessionTopic.value.trim();

            const minutes =
                Number(sessionMinutes.value);


            if (!topic) {

                alert(
                    "Please enter the topic you are studying."
                );

                sessionTopic.focus();

                return;

            }


            if (!minutes) {

                alert(
                    "Please choose how long you want to study."
                );

                sessionMinutes.focus();

                return;

            }


            if (
                !window.currentStudySession
            ) {

                return;

            }


            window.currentStudySession.started =
                true;

            window.currentStudySession.plannedMinutes =
                minutes;

            window.currentStudySession.topic =
                topic;


            startStudyBtn.disabled =
                true;

            finishStudyBtn.disabled =
                false;


            sessionTopic.disabled =
                true;

            sessionMinutes.disabled =
                true;


            timerStatus.textContent =
                "Focus mode is active. Keep going! 🔥";


            startStudyTimer();

        }
    );

}


/* =========================================
   TIMER
========================================= */

function startStudyTimer() {

    if (
        !window.currentStudySession
    ) {

        return;

    }


    if (
        window.currentStudySession.timer
    ) {

        clearInterval(
            window.currentStudySession.timer
        );

    }


    window.currentStudySession.elapsedSeconds =
        0;


    window.currentStudySession.timer =
        setInterval(
            () => {

                window.currentStudySession
                    .elapsedSeconds++;


                updateStudyTimer();

            },
            1000
        );

}


/* =========================================
   UPDATE TIMER
========================================= */

function updateStudyTimer() {

    if (!studyTimer) return;


    const totalSeconds =
        window.currentStudySession
            .elapsedSeconds;


    const minutes =
        Math.floor(
            totalSeconds / 60
        );

    const seconds =
        totalSeconds % 60;


    studyTimer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}


/* =========================================
   FINISH SESSION
========================================= */

if (finishStudyBtn) {

    finishStudyBtn.addEventListener(
        "click",
        () => {

            if (
                !window.currentStudySession ||
                !window.currentStudySession.started
            ) {
                return;
            }

            clearInterval(
                window.currentStudySession.timer
            );

            window.currentStudySession.timer = null;

            const studySession =
                window.currentStudySession;

            const topic =
                studySession.topic;

            if (!topic) {

                alert(
                    "Your study topic could not be found."
                );

                return;
            }

            const studySessionPage =
                document.getElementById(
                    "studySessionPage"
                );

            if (studySessionPage) {

                studySessionPage.style.display =
                    "none";

            }

            openStudyVerification(
                studySession
            );

        }
    );

}

/* =========================================
   OPEN STUDY VERIFICATION
========================================= */

function openStudyVerification(session) {

    const verificationPage =
        document.getElementById(
            "studyVerificationPage"
        );

    if (!verificationPage) {

        console.error(
            "Study Verification page was not found."
        );

        return;
    }

    const subjectIcons = {

        "Math": "📐",
        "English": "📖",
        "Kiswahili": "📝",
        "Biology": "🧬",
        "Chemistry": "🧪",
        "Physics": "⚡",
        "CRE": "📜",
        "Computer Studies": "💻"

    };

    document.getElementById(
        "verificationSubject"
    ).textContent =
        session.subject;

    document.getElementById(
        "verificationSubjectIcon"
    ).textContent =
        subjectIcons[session.subject] || "📚";

    document.getElementById(
        "verifiedTopic"
    ).textContent =
        session.topic;

    createVerificationQuestions(
        session
    );

    verificationPage.style.display =
        "flex";
}

/* =========================================
   CREATE VERIFICATION QUESTIONS
========================================= */

function createVerificationQuestions(session) {

    const container =
        document.getElementById(
            "verificationQuestions"
        );

    if (!container) {
        console.error(
            "Verification questions container not found."
        );
        return;
    }

    container.innerHTML = "";


    /* =========================================
       GET SUBJECT-SPECIFIC QUESTIONS
    ========================================= */

    let questions = null;

    if (
        session.subject === "Math" &&
        typeof mathematicsQuestionBank !== "undefined"
    ) {

        questions =
            mathematicsQuestionBank[
                session.topic
            ];

    }


    /* =========================================
       FALLBACK FOR UNKNOWN TOPICS
    ========================================= */

    if (
        !questions ||
        questions.length === 0
    ) {

        questions = [

            {
                question:
                    `What is the main idea or concept behind "${session.topic}"?`,

                type: "written"
            },

            {
                question:
                    `Explain one important thing you learned about "${session.topic}" in your own words.`,

                type: "written"
            },

            {
                question:
                    `Give one example of how "${session.topic}" can be applied or used.`,

                type: "written"
            }

        ];

    }


    /* =========================================
       CREATE THE QUESTION CARDS
    ========================================= */

    questions.forEach(
        (question, index) => {

            const card =
                document.createElement(
                    "div"
                );

            card.className =
                "verification-question-card";


            /* =====================================
               MULTIPLE CHOICE
            ===================================== */

            if (
                Array.isArray(
                    question.options
                ) &&
                question.options.length > 0
            ) {

                card.innerHTML = `

                    <span class="question-number">
                        QUESTION ${index + 1}
                    </span>

                    <p class="question-text">
                        ${question.question}
                    </p>

                    <div class="verification-options">
                        ${question.options
                            .map(
                                (option, optionIndex) => `
                                    <button
                                        type="button"
                                        class="verification-option"
                                        data-question="${index}"
                                        data-option="${optionIndex}"
                                    >
                                        ${option}
                                    </button>
                                `
                            )
                            .join("")}
                    </div>

                `;


                /* ---------------------------------
                   OPTION SELECTION
                --------------------------------- */

                const options =
                    card.querySelectorAll(
                        ".verification-option"
                    );


                options.forEach(
                    (option) => {

                        option.addEventListener(
                            "click",
                            () => {

                                options.forEach(
                                    (otherOption) => {

                                        otherOption.classList.remove(
                                            "selected"
                                        );

                                    }
                                );


                                option.classList.add(
                                    "selected"
                                );

                            }
                        );

                    }
                );

            }


            /* =====================================
               WRITTEN QUESTION
            ===================================== */

            else {

                card.innerHTML = `

                    <span class="question-number">
                        QUESTION ${index + 1}
                    </span>

                    <p class="question-text">
                        ${question.question}
                    </p>

                    <textarea
                        class="verification-written-answer"
                        data-question="${index}"
                        placeholder="Write your answer here..."
                        rows="4"
                    ></textarea>

                `;

            }


            container.appendChild(
                card
            );

        }
    );

}

/* =========================================
   BACK TO MISSION CONTROL
========================================= */

if (backToMissionBtn) {

    backToMissionBtn.addEventListener(
        "click",
        () => {

            if (
                window.currentStudySession &&
                window.currentStudySession.timer
            ) {

                clearInterval(
                    window.currentStudySession.timer
                );

            }


            const studySessionPage =
                document.getElementById(
                    "studySessionPage"
                );

            const missionPage =
                document.getElementById(
                    "missionControlPage"
                );


            if (studySessionPage) {

                studySessionPage.style.display =
                    "none";

            }


            if (missionPage) {

                missionPage.style.display =
                    "flex";

            }

        }
    );

}

 


/* =========================================
   GET USER NAME
========================================= */

function getUserName() {

    const profileData =
        localStorage.getItem(
            "mitPathfinderProfile"
        );


    if (!profileData) {

        return "Student";

    }


    try {

        const profile =
            JSON.parse(profileData);

        return profile.name ||
            "Student";

    } catch (error) {

        return "Student";

    }

}


/* =========================================
   CHECK-IN STARTUP
========================================= */

function initializeDailyCheckin() {

    if (!dailyCheckinPage) return;


    displayCheckinDate();

    displayCheckinGreeting();

}


/* =========================================
   INITIALIZE
========================================= */

initializeDailyCheckin();

/* =========================================
   SUBMIT STUDY VERIFICATION
========================================= */

const submitVerificationBtn =
    document.getElementById(
        "submitVerificationBtn"
    );

const verificationResult =
    document.getElementById(
        "verificationResult"
    );

const verificationResultIcon =
    document.getElementById(
        "verificationResultIcon"
    );

const verificationResultTitle =
    document.getElementById(
        "verificationResultTitle"
    );

const verificationResultMessage =
    document.getElementById(
        "verificationResultMessage"
    );

const verificationScore =
    document.getElementById(
        "verificationScore"
    );

const returnToMissionBtn =
    document.getElementById(
        "returnToMissionBtn"
    );


if (submitVerificationBtn) {

    submitVerificationBtn.addEventListener(
        "click",
        () => {

            const answerBoxes =
                document.querySelectorAll(
                    ".verification-written-answer"
                );


            /* -----------------------------------------
               MAKE SURE EVERY QUESTION IS ANSWERED
            ----------------------------------------- */

            let unanswered = 0;

            answerBoxes.forEach(
                (box) => {

                    if (
                        !box.value.trim()
                    ) {

                        unanswered++;

                    }

                }
            );


            if (unanswered > 0) {

                alert(
                    `You still have ${unanswered} question${
                        unanswered === 1 ? "" : "s"
                    } to answer.`
                );

                return;

            }


            /* -----------------------------------------
               FIRST VERSION SCORE
            ----------------------------------------- */

            /*
             * At this stage we are checking completion
             * rather than pretending to automatically
             * judge open-ended answers.
             */

            const totalQuestions =
                answerBoxes.length;

            const answeredQuestions =
                Array.from(answerBoxes)
                    .filter(
                        box =>
                            box.value.trim().length > 0
                    )
                    .length;


            const score =
                Math.round(
                    (
                        answeredQuestions /
                        totalQuestions
                    ) * 100
                );


            /* -----------------------------------------
               SAVE RESULT
            ----------------------------------------- */

            const session =
                window.currentStudySession;


            if (session) {

                session.verificationScore =
                    score;

                session.verificationComplete =
                    true;

                session.verificationDate =
                    new Date().toISOString();

            }


            /* -----------------------------------------
               SHOW RESULT
            ----------------------------------------- */

            verificationResult.style.display =
                "block";


            verificationScore.textContent =
                `${score}%`;


            if (score >= 100) {

                verificationResultIcon.textContent =
                    "🎉";

                verificationResultTitle.textContent =
                    "Study Session Verified!";

                verificationResultMessage.textContent =
                    "You completed every verification question. Great job staying accountable!";

            } else {

                verificationResultIcon.textContent =
                    "🧠";

                verificationResultTitle.textContent =
                    "Verification Complete";

                verificationResultMessage.textContent =
                    "You answered the verification questions. Keep reviewing your topic and strengthening your understanding.";

            }


            /* -----------------------------------------
               DISABLE SUBMISSION
            ----------------------------------------- */

            submitVerificationBtn.disabled =
                true;

            submitVerificationBtn.textContent =
                "✓ Verification Submitted";


            returnToMissionBtn.style.display =
                "block";


            /* -----------------------------------------
               SCROLL TO RESULT
            ----------------------------------------- */

            verificationResult.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }
    );

}


/* =========================================
   RETURN TO MISSION CONTROL
========================================= */

if (returnToMissionBtn) {

    returnToMissionBtn.addEventListener(
        "click",
        () => {

            const verificationPage =
                document.getElementById(
                    "studyVerificationPage"
                );

            const missionPage =
                document.getElementById(
                    "missionControlPage"
                );


            if (verificationPage) {

                verificationPage.style.display =
                    "none";

            }


            if (missionPage) {

                missionPage.style.display =
                    "flex";

            }

        }
    );

}

/* =========================================
   MATHEMATICS QUESTION BANK
========================================= */

const mathematicsQuestionBank = {

    "Quadratic Equations": [
        {
            question:
                "What is the general form of a quadratic equation?",
            options: [
                "ax² + bx + c = 0",
                "ax + b = 0",
                "ax³ + bx² + c = 0",
                "a/x + b = 0"
            ],
            answer: 0
        },

        {
            question:
                "What is the discriminant of ax² + bx + c = 0?",
            options: [
                "b² + 4ac",
                "b² - 4ac",
                "a² - 4bc",
                "4ac - b²"
            ],
            answer: 1
        },

        {
            question:
                "If the discriminant is greater than zero, how many distinct real roots does the quadratic have?",
            options: [
                "No real roots",
                "One real root",
                "Two distinct real roots",
                "Three real roots"
            ],
            answer: 2
        }
    ],


    "Trigonometry": [
        {
            question:
                "What is sin θ equal to in a right-angled triangle?",
            options: [
                "Adjacent / Hypotenuse",
                "Opposite / Hypotenuse",
                "Opposite / Adjacent",
                "Hypotenuse / Opposite"
            ],
            answer: 1
        },

        {
            question:
                "What is cos θ equal to?",
            options: [
                "Opposite / Hypotenuse",
                "Opposite / Adjacent",
                "Adjacent / Hypotenuse",
                "Hypotenuse / Adjacent"
            ],
            answer: 2
        },

        {
            question:
                "What is tan θ equal to?",
            options: [
                "Opposite / Adjacent",
                "Adjacent / Hypotenuse",
                "Hypotenuse / Opposite",
                "Adjacent / Opposite"
            ],
            answer: 0
        }
    ],


    "Probability": [
        {
            question:
                "What is the probability of an event that is certain to occur?",
            options: [
                "0",
                "0.5",
                "1",
                "2"
            ],
            answer: 2
        },

        {
            question:
                "What is the probability of an impossible event?",
            options: [
                "0",
                "0.25",
                "0.5",
                "1"
            ],
            answer: 0
        },

        {
            question:
                "If a fair coin is tossed once, what is the probability of getting heads?",
            options: [
                "0",
                "1/4",
                "1/2",
                "1"
            ],
            answer: 2
        }
    ],


    "Statistics": [
        {
            question:
                "What does the mean of a data set represent?",
            options: [
                "The middle value only",
                "The most frequent value",
                "The sum of values divided by the number of values",
                "The largest value"
            ],
            answer: 2
        },

        {
            question:
                "What is the median?",
            options: [
                "The most frequent value",
                "The middle value when data is ordered",
                "The difference between the largest and smallest values",
                "The average of the largest values"
            ],
            answer: 1
        },

        {
            question:
                "What is the mode?",
            options: [
                "The middle value",
                "The average value",
                "The most frequently occurring value",
                "The smallest value"
            ],
            answer: 2
        }
    ],


    "Vectors": [
    {
        question:
            "What quantity has both magnitude and direction?",
        options: [
            "Scalar",
            "Vector",
            "Constant",
            "Variable"
        ],
        answer: 1
    },

    {
        question:
            "Which of the following is a scalar quantity?",
        options: [
            "Velocity",
            "Force",
            "Displacement",
            "Mass"
        ],
        answer: 3
    },

    {
        question:
            "What is the magnitude of a vector?",
        options: [
            "Its direction only",
            "Its length or size",
            "Its starting point",
            "Its final coordinate only"
        ],
        answer: 1
    }
],


"Matrix": [
    {
        question:
            "What is a matrix?",
        options: [
            "A rectangular arrangement of numbers",
            "A single number",
            "A type of graph",
            "A mathematical equation with one variable"
        ],
        answer: 0
    },

    {
        question:
            "What is the order of a matrix with 2 rows and 3 columns?",
        options: [
            "3 × 2",
            "2 × 3",
            "2 × 2",
            "3 × 3"
        ],
        answer: 1
    },

    {
        question:
            "When can two matrices be added?",
        options: [
            "When they have the same order",
            "When they have different orders",
            "Only when both are square matrices",
            "Only when both contain positive numbers"
        ],
        answer: 0
    }
]

};
