// This file contains the logic for providing diet and wellness suggestions based on user selection.

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('wellness-form');
    const resultDiv = document.getElementById('wellness-result');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const selectedOption = document.querySelector('input[name="wellness"]:checked').value;
        let suggestions = '';

        switch (selectedOption) {
            case 'pregnant':
                suggestions = `
                    <h3>Diet and Wellness Suggestions for Pregnant Women:</h3>
                    <ul>
                        <li>Eat a balanced diet rich in fruits, vegetables, whole grains, and lean proteins.</li>
                        <li>Stay hydrated and drink plenty of water.</li>
                        <li>Include prenatal vitamins as recommended by your healthcare provider.</li>
                        <li>Engage in gentle exercises like walking or prenatal yoga.</li>
                    </ul>`;
                break;
            case 'pcod-pcos':
                suggestions = `
                    <h3>Diet and Wellness Suggestions for PCOD/PCOS:</h3>
                    <ul>
                        <li>Focus on a low-glycemic index diet to manage insulin levels.</li>
                        <li>Incorporate plenty of fiber-rich foods like fruits, vegetables, and whole grains.</li>
                        <li>Limit processed foods and sugars.</li>
                        <li>Regular physical activity can help manage symptoms.</li>
                    </ul>`;
                break;
            case 'normal-cycle':
                suggestions = `
                    <h3>Diet and Wellness Suggestions for Normal Cycle:</h3>
                    <ul>
                        <li>Maintain a balanced diet with a variety of nutrients.</li>
                        <li>Stay active with regular exercise.</li>
                        <li>Keep track of your menstrual cycle for better health awareness.</li>
                        <li>Manage stress through relaxation techniques like meditation or yoga.</li>
                    </ul>`;
                break;
            default:
                suggestions = '<p>Please select an option to see suggestions.</p>';
        }

        resultDiv.innerHTML = suggestions;
    });
});