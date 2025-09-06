    const quizData = [
      {
        question: "Which one is the best option for you to extinguish your hunger?",
        options: [
          "A Big Chunk of Beef Steak with Mash Potatoes",
          "Chicken With Avocadoes",
          "A large piece of Salmon Fillet with fish dressing",
          "A Woodfired Pizza with veggies and meat toppings"
        ],
        correct: 3
      },
      {
        question: "Which one of the following is undeniable?",
        options: [
          "There is no difference between an Ice-Cream and a Pimp",
          "Ice-Cream and Chocolate are made for each other",
          "Nothing in this world can prevent you from having a piece of dessert",
          "I am starving for having a mouth watering dessert which could be better than main dishes"
        ],
        correct: 1
      },
      {
        question: "Which one of the following is really good for your temptation?",
        options: [
          "I can substitute Ice-cream for Chocolate to amuse myself",
          "I can substitute Fish for Chicken because I am a Sea Food Lover",
          "I can substitute Chicken for beef if I have an offer to induce my taste bud with Chicken for seven days",
          "I can substitute Dessert for Starters and Main Dishes Since I have had Enough for Today"
        ],
        correct: 2
      }
    ];

    const questionEl = document.getElementById("question");
    const options = [
      document.getElementById("ans1"),
      document.getElementById("ans2"),
      document.getElementById("ans3"),
      document.getElementById("ans4")
    ];
    const radios = [
      document.getElementById("opt1"),
      document.getElementById("opt2"),
      document.getElementById("opt3"),
      document.getElementById("opt4")
    ];
    const submitBtn = document.getElementById("submit");
    const resetBtn = document.getElementById("reset");
    const resultEl = document.getElementById("result");

    let currentQuestion = 0;
    let score = 0;

    function loadQuestion() {
      const current = quizData[currentQuestion];
      questionEl.textContent = current.question;
      current.options.forEach((opt, idx) => {
        options[idx].textContent = opt;
        radios[idx].checked = false;
      });
      resultEl.textContent = "";
    }

    function getSelected() {
      return radios.findIndex(radio => radio.checked);
    }

    function showResult() {
      questionEl.textContent = "🎉 Quiz Completed!";
      document.querySelector("ul").style.display = "none";
      submitBtn.style.display = "none";
      resultEl.innerHTML = `Your Score: <span style="color: lightgreen;">${score}/${quizData.length}</span><br>Thanks for participating! 🏆`;
    }

    submitBtn.addEventListener("click", () => {
      const selected = getSelected();
      if (selected === -1) {
        alert("Please select an option before submitting.");
        return;
      }

      if (selected === quizData[currentQuestion].correct) {
        score++;
      }

      currentQuestion++;
      if (currentQuestion < quizData.length) {
        loadQuestion();
      } else {
        showResult();
      }
    });

    resetBtn.addEventListener("click", () => {
      currentQuestion = 0;
      score = 0;
      resultEl.textContent = "";
      document.querySelector("ul").style.display = "block";
      submitBtn.style.display = "inline-block";
      loadQuestion();
    });

    // Initialize quiz
    loadQuestion();
