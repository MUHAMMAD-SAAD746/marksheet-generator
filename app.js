var userName = prompt("Please enter your name ")

if(!isNaN(userName)){
    alert("please enter a valid name numbers are invalid")
}
else{
    var userClass = +prompt("Please enter your class in numbers \n if you are university student enter any number greater then 12")
    if (isNaN(userClass)) {
    allert("please enter valid class. alphabets are not allowed")
}
else {
    if (userClass == 10 || userClass == 9) {
        var eng, urdu, maths, obtainMarks, percentage, grade;
        eng = +prompt("Please enter your English marks : ")
        if (eng >= 0 || eng <= 100) {
            urdu = +prompt("Please enter your Urdu marks : ")
            if (urdu >= 0 || urdu <= 100) {
                maths = +prompt("please enter your maths marks : ")
                if (maths >= 0 || maths <= 100) {
                    obtainMarks = eng + urdu + maths;
                    percentage = (obtainMarks / 300) * 100;
                    if (percentage >= 90) {
                        grade = "A+"
                    }
                    else if (percentage >= 80 && percentage < 90) {
                        grade = "A"
                    }
                    else if (percentage >= 75 && percentage < 80) {
                        grade = "B+"
                    }
                    else if (percentage >= 70 && percentage < 75) {
                        grade = "B"
                    }
                    else if (percentage >= 65 && percentage < 70) {
                        grade = "C+"
                    }
                    else if (percentage >= 60 && percentage < 65) {
                        grade = "C"
                    }
                    else if (percentage >= 55 && percentage < 60) {
                        grade = "C"
                    }
                    else {
                        grade = "fail"
                    }

                    if (grade != "fail") {
                        document.writeln("<h1 style='color: green;'>Congratulations! " + userName + " you are promoted to next class</h1><br><br>")
                    }
                    else {
                        document.writeln("<h1 style='color: red;'>Unfortunately:( " + userName + " you are fail</h1><br><br>")
                    }


                    document.writeln(
                        `<table class="table table-striped">
  <thead>
    <tr>
      <th scope="col"># &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
      <th scope="col">Subject</th>
      <th scope="col">Obtain Marks</th>
      <th scope="col">Total Marks</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>English</td>
      <td>${eng}</td>
      <td>100</td>
    </tr>
    <tr>
      <th scope="row">2</th>
      <td>Urdu</td>
      <td>${urdu}</td>
      <td>100</td>
    </tr>
    <tr>
      <th scope="row">3</th>
      <td>Maths</td>
      <td>${maths}</td>
      <td>100</td>
    </tr>
    <tr>
      <th scope="row">4</th>
      <th scope="row">TOTAL</th>
      <td>${obtainMarks}</td>
      <td>300</td>
    </tr>
    <tr>
      <th scope="row">5</th>
      <th scope="row">percentage</th>
      <td colspan="2">${percentage}</td>
    </tr>
    <tr>
      <th scope="row">6</th>
      <th scope="row">grade</th>
      <td colspan="2">${grade}</td>
    </tr>
  </tbody>
</table>`
                    )
                }
                else {
                    alert("please enter valid maths marks")
                }
            }
            else {
                alert("please enter valid urdu marks")
            }
        }
        else {
            alert("please enter valid english marks")
        }
    }
    else if (userClass == 11 || userClass == 12) {
        var chemistry, physics, computer, obtainMarks_p2, percentage_p2, grade_p2;

        chemistry = +prompt("Please enter your chemistry marks : ")
        if (chemistry >= 0 || chemistry <= 100) {
            physics = +prompt("Please enter your Physics marks : ")
            if (physics >= 0 || physics <= 100) {
                computer = +prompt("Please enter your Computer marks : ")
                if (computer >= 0 || computer <= 100) {
                    obtainMarks_p2 = chemistry + physics + computer;
                    percentage_p2 = (obtainMarks_p2 / 300) * 100;


                    if (percentage_p2 >= 90) {
                        grade_p2 = "A+"
                    }
                    else if (percentage_p2 >= 80 && percentage_p2 < 90) {
                        grade_p2 = "A"
                    }
                    else if (percentage_p2 >= 75 && percentage_p2 < 80) {
                        grade_p2 = "B+"
                    }
                    else if (percentage_p2 >= 70 && percentage_p2 < 75) {
                        grade_p2 = "B"
                    }
                    else if (percentage_p2 >= 65 && percentage_p2 < 70) {
                        grade_p2 = "C+"
                    }
                    else if (percentage_p2 >= 60 && percentage_p2 < 65) {
                        grade_p2 = "C"
                    }
                    else if (percentage_p2 >= 55 && percentage_p2 < 60) {
                        grade_p2 = "C"
                    }
                    else {
                        grade_p2 = "fail"
                    }


                    if (grade_p2 != "fail") {
                        document.writeln("<h1 style='color: green;'>Congratulations! " + userName + " you are promoted to next class</h1><br><br>")
                    }
                    else {
                        document.writeln("<h1 style='color: red;'>Unfortunately:( " + userName + " you are fail</h1><br><br>")
                    }


                    document.writeln(
                        `<table class="table table-striped">
  <thead>
    <tr>
      <th scope="col"># &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</th>
      <th scope="col">Subject</th>
      <th scope="col">Obtain Marks</th>
      <th scope="col">Total Marks</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>Chemistry</td>
      <td>${chemistry}</td>
      <td>100</td>
    </tr>
    <tr>
      <th scope="row">2</th>
      <td>Physics</td>
      <td>${physics}</td>
      <td>100</td>
    </tr>
    <tr>
      <th scope="row">3</th>
      <td>Computer</td>
      <td>${computer}</td>
      <td>100</td>
    </tr>
    <tr>
      <th scope="row">4</th>
      <th scope="row">TOTAL</th>
      <td>${obtainMarks_p2}</td>
      <td>300</td>
    </tr>
    <tr>
      <th scope="row">5</th>
      <th scope="row">percentage</th>
      <td colspan="2">${percentage_p2}</td>
    </tr>
    <tr>
      <th scope="row">6</th>
      <th scope="row">grade</th>
      <td colspan="2">${grade_p2}</td>
    </tr>
  </tbody>
</table>`
                    )
                }
                else {
                    alert("please enter valid Computer marks")
                }
            }
            else {
                alert("please enter valid Physics marks")
            }
        }
        else {
            alert("please enter valid Chemistry marks")
        }
    }
    else if (userClass < 9) {
        document.writeln("<h1 style='color: orange;'>Sorry! " + userName + " this program is for the students of class 9 and above.</h1>")
    }
    else {
        document.writeln("<h1 style='color: orange;'>" + userName + "what are you doing here?</h1> <br> <p>this program is not for the students above class 12 <br> go and make your own program</p>")
    }
}
}

