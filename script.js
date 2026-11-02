const answers = {
    Question1: "11",
    Question2: "All of the above",
    Question3: "Blue",
    Question4: "Golden",
    Question5: "Samas",
    Question6: "FalconFire",
    Question7: "Vortigaunt",
    Question8: "25",
    Question9: "Quebec",
    Question10: "Mecha Ridley",
    Question11: "sleep"
};

function check() {
    const form = document.forms.namedItem("Quiz");
    const result = document.getElementById("text");

    if (!form || !result) {
        throw new Error("You know you HAVE TO answer the questions, right?");
    }

    const responses = new FormData(form);
    const correct = Object.entries(answers).reduce((score, [question, answer]) => {
        return score + (responses.get(question) === answer ? 1 : 0);
    }, 0);

    result.textContent = `All right you got... ${correct} out-a ${Object.keys(answers).length} thats like uhhh...how I.. expeted yeah, expeted.`;
}
