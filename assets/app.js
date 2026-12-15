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
const addTodoBtn=document.getElementById('addTodoBtn')
const updateTodoBtn=document.getElementById('updateTodoBtn')
const addTaskTitle=document.getElementById('addTaskTitle')


let stdArr=[];


// localStorage.setItem('Stdinfo',JSON.stringify(stdArr))
if(localStorage.getItem('Stdinfo')){
    stdArr=JSON.parse(localStorage.getItem('Stdinfo'))  //for get
}
// cl(stdArr)



function setCompletedState(val){
    if(val === "Completed"){
        return 'badge-success';
    }else{
        return 'badge-danger';
    }
}

function onEdit(ele){
  Edit_Id=ele.closest('tr').id;
  let Edit_Obj=stdArr.find(s=>{
        return s.stdId===Edit_Id
    })
    nameControl.value=Edit_Obj.name;
    emailControl.value=Edit_Obj.email;
    contactControl.value=Edit_Obj.contact;
    dobControl.value=Edit_Obj.dob;
    genderControl.value=Edit_Obj.gender;
    courseConteol.value=Edit_Obj.course;
    feesControl.value=Edit_Obj.fees ;
    addressControl.value=Edit_Obj.adress;
    addTodoBtn.classList.add('d-none');
    updateTodoBtn.classList.remove('d-none');
    addTaskTitle.innerText='Update a Student Info'
    localStorage.setItem("Edit_Id",Edit_Id)
    
}

function onUpdate(){
    let Update_Id=localStorage.getItem('Edit_Id');
    let Update_Obj={
        name:nameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        dob:dobControl.value,
        gender:genderControl.value,
        course:courseConteol.value,
        fees:feesControl.value,
        adress:addressControl.value,
        stdId:Update_Id
    }
    let getIndex=stdArr.findIndex(s=>{
        return s.stdId===Update_Id
})
stdArr[getIndex]=Update_Obj;
    localStorage.setItem("Stdinfo",JSON.stringify(stdArr))
    stdForm.reset();
    updateTodoBtn.classList.add('d-none');
    addTodoBtn.classList.remove('d-none');
    addTaskTitle.innerText='Add a Student Details';
    swal.fire({
    title:`New Student Info wit Id ${Update_Id} Updated Successfully!!!`,
    timer : 3000 ,
    icon: "success"
})

 createTable(stdArr);
}
function onRemove(ele){
  let REMOVE_ID = ele.closest('tr').id;
  Swal.fire({
  title: `Do you want remove the Student with id ${REMOVE_ID}?`,
  showDenyButton: true,
  showCancelButton: true,
  confirmButtonText: "Confirm",
  denyButtonText: `Don't Remove`
}).then((result) => {
  if (result.isConfirmed){
    let removeIndex=stdArr.findIndex(s=>s.stdId==REMOVE_ID)
    stdArr.splice(removeIndex,1);
    localStorage.setItem('Stdinfo',JSON.stringify(stdArr));
    ele.closest('tr').remove()
    Swal.fire({
    title: `The blog with id ${REMOVE_ID} is removed successfully!!!.`,
    icon: 'success',
    timer:3000
})
}
});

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
                        <button class="btn btn-sm btn-info" onClick="onEdit(this)">
                            <i class="fa-solid fa-pen-to-square"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onClick="onRemove(this)">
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
updateTodoBtn.addEventListener('click',onUpdate)