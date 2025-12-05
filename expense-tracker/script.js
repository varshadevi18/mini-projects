let total=0;
function add(){

    const n= document.getElementById("name").value;
    const a =parseFloat(document.getElementById("amt").value);

    if(!n || isNaN(a)){

        alert("Enter valid name and amount");
        return;
        }
        
        const li= document.createElement("li");
        li.innerText= n+ "- ₹" + a.toFixed(2);
        document.getElementById("list").append(li);
        total+=a;
        document.getElementById("total").innerText=total.toFixed(2);

        document.getElementById("name").value="";
        document.getElementById("amt").value="";

        }