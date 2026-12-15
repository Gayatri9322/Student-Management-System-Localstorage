const cl=console.log;

const stdForm=document.getElementById('stdForm')
const nameControl=document.getElementById('name')
const emailControl=document.getElementById('email')
const contactControl=document.getElementById('contact')
const dobControl=document.getElementById('dob')
const genderControl=document.getElementById('gender')
const courseConteol=document.getElementById('course')
const feesControl=document.getElementById('fees')
const addressControl=document.getElementById('address')
const stdTableBody=document.getElementById('stdTableBody')


let stdArr=[];

// localStorage.setItem('Stdinfo',JSON.stringify(stdArr))
if(localStorage.getItem('Stdinfo')){
    stdArr=JSON.parse(localStorage.getItem('Stdinfo'))  //for get
}
cl(stdArr)



function setCompletedState(val){
    if(val === "Completed"){
        return 'badge-success';
    }else{
        return 'badge-danger';
    }
}

function createTable(arr){
    let result='';
    arr.forEach(ele=> {
       result+=`<tr id="${ele.stdId}">
                    <td>${ele.name}</td>
                    <td>${ele.email}</td>
                    <td>${ele.contact}</td>
                    <td>${ele.dob}</td>
                    <td>${ele.gender}</td>
                    <td>${ele.course}</td>
                    <td>
                    <span class="badge ${setCompletedState(ele.fees)}">
                    ${ele.fees}
                    </span>
                    </td>
                    <td>${ele.adress}</td>
                    <td>
                        <button class="btn btn-sm btn-info" onClick="onEdit(this)">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onClick="onRemove(this)">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </td>
                </tr>` 
    });
stdTableBody.innerHTML=result;
}
createTable(stdArr)


function onAddstd(eve){
    eve.preventDefault();
    // cl("submitted")
    let newObj={
        name:nameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        dob:dobControl.value,
        gender:genderControl.value,
        course:courseConteol.value,
        fees:feesControl.value,
        adress:addressControl.value,
        stdId:crypto.randomUUID()
    }
//  cl(newObj)
stdForm.reset();
stdArr.unshift(newObj);
localStorage.setItem('Stdinfo', JSON.stringify(stdArr))

let tr=document.createElement('tr');
tr.id=newObj.stdId;
tr.innerHTML=`<td>${newObj.name}</td>
                    <td>${newObj.email}</td>
                    <td>${newObj.contact}</td>
                    <td>${newObj.dob}</td>
                    <td>${newObj.gender}</td>
                    <td>${newObj.course}</td>
                    <td>
                    <span class="badge ${setCompletedState(newObj.fees)}">
                    ${newObj.fees}
                    </span>
                    </td>
                    <td>${newObj.adress}</td>
                    <td>
                        <button class="btn btn-sm btn-info">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button class="btn btn-sm btn-danger">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </td>`
stdTableBody.prepend(tr)
swal.fire({
    title:`New Student Info Created Successfully!!!`,
    timer : 3000 ,
    icon: "success"
})
}






stdForm.addEventListener('submit',onAddstd)