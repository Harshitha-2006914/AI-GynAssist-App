// This file contains the logic for displaying PCOD/PCOS information and handling user interactions on the PCOD/PCOS page.

document.addEventListener("DOMContentLoaded", function() {
    const pcodPcosData = {
        difference: "PCOD (Polycystic Ovarian Disease) and PCOS (Polycystic Ovarian Syndrome) are often confused, but they are not the same. PCOD is a condition where the ovaries produce a larger number of immature or partially mature eggs, while PCOS is a hormonal disorder that affects how a woman's ovaries work.",
        symptoms: [
            "Irregular periods",
            "Excessive hair growth (hirsutism)",
            "Weight gain",
            "Acne or oily skin",
            "Thinning hair"
        ],
        causes: "The exact cause of PCOD/PCOS is not known, but factors like genetics, insulin resistance, and hormonal imbalances may contribute to the condition.",
        diet: [
            "Eat a balanced diet rich in whole foods, fruits, and vegetables.",
            "Incorporate lean proteins and healthy fats.",
            "Limit processed foods and sugars."
        ],
        habits: [
            "Regular exercise to maintain a healthy weight.",
            "Stay hydrated.",
            "Manage stress through mindfulness or yoga."
        ],
        whenToSeeDoctor: "If you experience symptoms like irregular periods, excessive hair growth, or difficulty in conceiving, it's advisable to consult a gynecologist."
    };

    const displayInfo = () => {
        document.getElementById("difference").innerText = pcodPcosData.difference;
        document.getElementById("symptoms").innerHTML = pcodPcosData.symptoms.map(symptom => `<li>${symptom}</li>`).join('');
        document.getElementById("causes").innerText = pcodPcosData.causes;
        document.getElementById("diet").innerHTML = pcodPcosData.diet.map(item => `<li>${item}</li>`).join('');
        document.getElementById("habits").innerHTML = pcodPcosData.habits.map(item => `<li>${item}</li>`).join('');
        document.getElementById("whenToSeeDoctor").innerText = pcodPcosData.whenToSeeDoctor;
    };

    displayInfo();
});