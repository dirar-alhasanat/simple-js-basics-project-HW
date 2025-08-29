let _cuont = 1;
document.addEventListener("DOMContentLoaded",() => {
    function addStudent(){
        let names = document.getElementById("name").value;
        let scores = Number(document.getElementById("score").value);
        let msg = document.getElementById("msg");
        let table = document.getElementById("list");
        let avg = document.getElementById("avg");
        let cuont_ =document.getElementById("count");
        let total=Number(cuont_.textContent);
        let columns =[];
        

        if ( scores < 0 || scores > 100 ) {
            msg.textContent = "Please Enter score corcte value";
        }
        else if (names === ""|| isNaN(scores)){
            msg.textContent = "PLease Enter name and score";
        }
        
            let tr = document.createElement("tr");
            let th1 =document.createElement("td");
                th1.textContent = _cuont ;
                columns.push(th1);
                

            let th2 =document.createElement("td");
                th2.textContent = names ;
                columns.push(th2);

            let th3 =document.createElement("td");
                th3.textContent = scores ;
                columns.push(th3);

            let th4 =document.createElement("td");
            if (scores >= 50 && scores <= 67) {
                th4.textContent = "C" ;
            }
            else if (scores >= 68 && scores <= 74){
                th4.textContent="D";
            }   
            else if (scores >= 75 && scores <= 84){
                th4.textContent="B";
            }
            else if (scores >= 85 && scores <= 100){
                th4.textContent="A";
            } 
            else{th4.textContent="F";}
            columns.push(th4);
            let th5 =document.createElement("td");
                
            if (scores >= 50){
                th5.textContent = "Pass" ;
                th5.classList.add("pass","status");
            }
            else{
                th5.textContent="Fail";
                th5.classList.add("fail","status");
            }
            columns.push(th5);      
         
        
        columns.forEach(col =>tr.appendChild(col)) ;

        table.appendChild(tr);

        
        total+=scores;
        cuont_.textContent = total;
        avg.textContent = total/_cuont;
        _cuont++;

    }
    
    function clearList (){
        document.getElementById("name").value = "";
        document.getElementById("score").value = "";
    }

    window.clearList = clearList;
    window.addStudent = addStudent;
});