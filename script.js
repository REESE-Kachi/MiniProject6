function check(){
    var qno1 = document.Quiz.Question1.value;
    var qno2 = document.Quiz.Question2.value;
    var qno3 = document.Quiz.Question3.value;
    var qno4 = document.Quiz.Question4.value;
    var qno5 = document.Quiz.Question5.value;
    var qno6 = document.Quiz.Question6.value;
    var qno7 = document.Quiz.Question7.value;
    var qno8 = document.Quiz.Question8.value;
    var qno9 = document.Quiz.Question9.value;
    var qno10 = document.Quiz.Question10.value;
    var qno11 = document.Quiz.Question11.value;

        if (qno1 === "11") {
            correct++;
        }
          
        if (qno2 === "All of the above") {
            correct++;
        }
         
        if (qno3 === "Blue") {
            correct++;
        }
          
        if (qno4 === "Golden") {
            correct++;
        }
         
        if (qno5 === "Samas") {
            correct++;
        }
          
        if (qno6 === "FalconFire") {
            correct++;
        }

        if (qno7 === "Vortigaunt") {
            correct++;
        }
         
        if (qno8 === "25") {
            correct++;
        }
          
        if (qno9 === "Quebec") {
            correct++;
        }
         
        if (qno10 === "Mecha Ridley") {
            correct++;
        }
          
        if (qno11 === "sleep") {
            correct++;
        }
    
        document.getElementById("text").innerHTML = correct;
}



