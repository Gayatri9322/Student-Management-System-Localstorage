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


let stdArr=[];
// localStorage.setItem('Stdinfo',JSON.stringify(stdArr))
if(localStorage.getItem('Stdinfo')){
    stdArr=JSON.parse(localStorage.getItem('Stdinfo'))  //for get
}
cl(stdArr)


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
}



stdForm.addEventListener('submit',onAddstd)