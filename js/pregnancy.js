// This file contains the logic for displaying month-by-month pregnancy information and handling user interactions on the pregnancy page.

document.addEventListener('DOMContentLoaded', function() {
    const monthSelect = document.getElementById('month-select');
    const infoContainer = document.getElementById('info-container');

    const pregnancyData = [
        {
            month: 1,
            bodyChanges: "Your body is starting to prepare for pregnancy. You may experience fatigue and morning sickness.",
            babyDevelopment: "The fertilized egg is implanting in the uterus.",
            foodsToEat: "Fruits, vegetables, whole grains, and lean proteins.",
            foodsToAvoid: "Alcohol, raw fish, and unpasteurized dairy.",
            exercises: "Gentle walking and stretching."
        },
        {
            month: 2,
            bodyChanges: "Hormonal changes may cause mood swings and nausea.",
            babyDevelopment: "The baby's heart is starting to beat.",
            foodsToEat: "Leafy greens, nuts, and dairy products.",
            foodsToAvoid: "Caffeine and processed foods.",
            exercises: "Prenatal yoga and light walking."
        },
        {
            month: 3,
            bodyChanges: "You may start to feel more energetic as nausea decreases.",
            babyDevelopment: "The baby is developing arms and legs.",
            foodsToEat: "Protein-rich foods and plenty of water.",
            foodsToAvoid: "High-mercury fish and excessive sugar.",
            exercises: "Swimming and gentle aerobics."
        },
        {
            month: 4,
            bodyChanges: "Your belly may start to show as the baby grows.",
            babyDevelopment: "The baby can now hear sounds.",
            foodsToEat: "Whole grains, fruits, and healthy fats.",
            foodsToAvoid: "Raw eggs and soft cheeses.",
            exercises: "Walking and prenatal Pilates."
        },
        {
            month: 5,
            bodyChanges: "You may experience back pain as your body adjusts.",
            babyDevelopment: "The baby is developing a sense of taste.",
            foodsToEat: "Lean meats, beans, and dairy.",
            foodsToAvoid: "Excessive salt and sugar.",
            exercises: "Stretching and light strength training."
        },
        {
            month: 6,
            bodyChanges: "You may feel the baby moving more frequently.",
            babyDevelopment: "The baby's lungs are developing.",
            foodsToEat: "Fruits, vegetables, and whole grains.",
            foodsToAvoid: "Caffeine and junk food.",
            exercises: "Walking and prenatal yoga."
        },
        {
            month: 7,
            bodyChanges: "You may experience swelling in your feet and ankles.",
            babyDevelopment: "The baby is gaining weight and developing fat.",
            foodsToEat: "Healthy snacks and plenty of water.",
            foodsToAvoid: "High-sugar foods and caffeine.",
            exercises: "Gentle stretching and swimming."
        },
        {
            month: 8,
            bodyChanges: "You may feel more tired as your body works harder.",
            babyDevelopment: "The baby's brain is developing rapidly.",
            foodsToEat: "Nutrient-rich foods and hydration.",
            foodsToAvoid: "Processed foods and high-sodium snacks.",
            exercises: "Walking and prenatal classes."
        },
        {
            month: 9,
            bodyChanges: "You may feel anxious as you prepare for labor.",
            babyDevelopment: "The baby is ready for birth.",
            foodsToEat: "Light meals and hydration.",
            foodsToAvoid: "Heavy meals and caffeine.",
            exercises: "Gentle walking and relaxation techniques."
        }
    ];

    monthSelect.addEventListener('change', function() {
        const selectedMonth = parseInt(monthSelect.value);
        const monthInfo = pregnancyData.find(data => data.month === selectedMonth);
        displayMonthInfo(monthInfo);
    });

    function displayMonthInfo(monthInfo) {
        infoContainer.innerHTML = `
            <h2>Month ${monthInfo.month}</h2>
            <h3>Body Changes:</h3>
            <p>${monthInfo.bodyChanges}</p>
            <h3>Baby Development:</h3>
            <p>${monthInfo.babyDevelopment}</p>
            <h3>Foods to Eat:</h3>
            <p>${monthInfo.foodsToEat}</p>
            <h3>Foods to Avoid:</h3>
            <p>${monthInfo.foodsToAvoid}</p>
            <h3>Gentle Exercises:</h3>
            <p>${monthInfo.exercises}</p>
        `;
    }
});