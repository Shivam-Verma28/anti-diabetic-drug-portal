// Navigation functionality
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Remove active class from all nav buttons
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Add active class to clicked button
    const clickedBtn = Array.from(navButtons).find(btn => btn.getAttribute('onclick').includes(sectionId));
    if (clickedBtn) {
        clickedBtn.classList.add('active');
    }

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ... existing toggleDrugDetails, filterDrugs functions ...

// QUIZ LOGIC
let currentQuestionIndex = 0;
let score = 0;
const quizQuestions = [
    {
        question: "Which drug is considered the first-line treatment for Type 2 Diabetes?",
        options: ["Glibenclamide", "Metformin", "Insulin", "Sitagliptin"],
        correct: 1,
        explanation: "Metformin is the first-line agent because it is effective, weight-neutral, has low hypoglycemia risk, and is cost-effective."
    },
    {
        question: "What is the primary mechanism of action for SGLT2 inhibitors like Empagliflozin?",
        options: ["Increasing insulin secretion", "Reducing hepatic glucose production", "Increasing urinary glucose excretion", "Slowing carbohydrate absorption"],
        correct: 2,
        explanation: "SGLT2 inhibitors block the reabsorption of glucose in the kidneys, leading to its excretion in the urine."
    },
    {
        question: "Which class of drugs carries the highest risk of hypoglycemia?",
        options: ["Biguanides", "DPP-4 Inhibitors", "Sulfonylureas", "SGLT2 Inhibitors"],
        correct: 2,
        explanation: "Sulfonylureas stimulate insulin secretion regardless of blood glucose levels, significantly increasing hypoglycemia risk."
    },
    {
        question: "What is a rare but serious adverse effect associated with Metformin?",
        options: ["Pancreatitis", "Lactic Acidosis", "Euglycemic DKA", "Bladder Cancer"],
        correct: 1,
        explanation: "Lactic Acidosis is a rare but life-threatening complication of Metformin, especially in patients with renal impairment."
    },
    {
        question: "Which drug mimics the action of the hormone amylin?",
        options: ["Pramlintide", "Exenatide", "Sitagliptin", "Vildagliptin"],
        correct: 0,
        explanation: "Pramlintide is a synthetic analogue of amylin, co-secreted with insulin to slow gastric emptying and promote satiety."
    }
];

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'none';
    document.getElementById('quiz-active').style.display = 'block';
    showQuestion();
}

function showQuestion() {
    const q = quizQuestions[currentQuestionIndex];
    document.getElementById('question-text').textContent = q.question;
    document.getElementById('question-progress').textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
    document.getElementById('score-display').textContent = `Score: ${score}`;
    document.getElementById('progress-fill').style.width = `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    document.getElementById('explanation-container').style.display = 'none';
    
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'tab-button';
        btn.style.width = '100%';
        btn.style.textAlign = 'left';
        btn.style.padding = '15px';
        btn.textContent = option;
        btn.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selectedIndex) {
    const q = quizQuestions[currentQuestionIndex];
    const options = document.getElementById('options-container').children;
    
    // Disable all options
    for (let opt of options) {
        opt.disabled = true;
    }

    const isCorrect = selectedIndex === q.correct;
    if (isCorrect) {
        score++;
        options[selectedIndex].style.background = '#d1fae5';
        options[selectedIndex].style.borderColor = '#10b981';
        document.getElementById('feedback-title').textContent = '✅ Correct!';
        document.getElementById('feedback-title').style.color = '#10b981';
    } else {
        options[selectedIndex].style.background = '#fee2e2';
        options[selectedIndex].style.borderColor = '#ef4444';
        options[q.correct].style.background = '#d1fae5';
        options[q.correct].style.borderColor = '#10b981';
        document.getElementById('feedback-title').textContent = '❌ Incorrect';
        document.getElementById('feedback-title').style.color = '#ef4444';
    }

    document.getElementById('explanation-text').textContent = q.explanation;
    document.getElementById('explanation-container').style.display = 'block';
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quiz-active').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'block';
    document.getElementById('final-score').textContent = `${score} / ${quizQuestions.length}`;
    
    let message = "";
    if (score === quizQuestions.length) message = "Perfect! You're a pharmacology expert!";
    else if (score >= quizQuestions.length * 0.7) message = "Great job! You have a solid understanding of anti-diabetic drugs.";
    else message = "Good effort! Consider reviewing the Revision section to strengthen your knowledge.";
    
    document.getElementById('result-message').textContent = message;
}

function resetQuiz() {
    startQuiz();
}

// Drug details toggle functionality
function toggleDrugDetails(drugId) {
    const drugDetails = document.getElementById(drugId);
    if (drugDetails) {
        drugDetails.classList.toggle('show');
    }
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Add keyboard navigation support
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach((btn, index) => {
        btn.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowRight' && index < navButtons.length - 1) {
                navButtons[index + 1].click();
            } else if (e.key === 'ArrowLeft' && index > 0) {
                navButtons[index - 1].click();
            }
        });
    });
});

// Print functionality for revision section
function printRevision() {
    const revisionSection = document.getElementById('revision');
    if (revisionSection) {
        const printWindow = window.open('', '', 'height=600,width=800');
        printWindow.document.write(revisionSection.innerHTML);
        printWindow.print();
    }
}
// Search functionality
function filterDrugs() {
    const input = document.getElementById('drugSearch');
    const filter = input.value.toLowerCase();
    
    // Switch to 'drugs' section if not already there to show results
    const activeSection = document.querySelector('.section.active');
    if (activeSection.id !== 'drugs' && filter.length > 2) {
        showSection('drugs');
    }

    const drugItems = document.querySelectorAll('.drug-item');
    const drugCategories = document.querySelectorAll('.drug-category');

    drugItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(filter)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });

    drugCategories.forEach(category => {
        const h3 = category.querySelector('h3');
        const text = h3 ? h3.textContent.toLowerCase() : "";
        const visibleItems = category.querySelectorAll('.drug-item[style=""]');
        
        if (text.includes(filter) || visibleItems.length > 0) {
            category.style.display = "";
        } else {
            category.style.display = "none";
        }
    });
}
