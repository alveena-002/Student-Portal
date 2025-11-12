//Current Date and Time
document.addEventListener("DOMContentLoaded",()=>{
    const dateTimeElement=document.getElementById("datetime")
    if(dateTimeElement){
        const now = new Date();
        dateTimeElement.textContent ="Current Date and Time: " + now.toLocaleString();
    }
});
// Form Validation
const form=document.querySelector("#registrationform");
if(form){
    form.addEventListener("submit",(e)=>{
        e.preventDefault();
        const name=document.querySelector("#name").value.trim();
        const email=document.querySelector("#email").value.trim();
        const password=document.querySelector("#password").value;
        const phone=document.querySelector("#phone").value.trim();
        const credits=Number(document.querySelector("#credits").value);
        const messageE1 = document.querySelector("#formMessage");
        if(messageE1) messageE1.textContent = "";
        if(!name || !email || !password || !phone){
            if(messageE1) messageE1.textContent="Please fill all the Required Fields.";
            else alert("Please fill all the Required Fields.");
            return;
        }
        if(!email.includes("@")) {
            if(messageE1) messageE1.textContent="Invalid Email";
            else alert("Invalid Email.");
            return;
        }
        if(password.length < 6){
            if(messageE1) messageE1.textContent="Password must be at least 6 characters.";
            else alert("Password must be at least 6 characters.");
            return;
        }
        if(credits <1 || credits > 4){
            if(messageE1) messageE1.textContent="Credit hours must be between 1 and 4.";
             else alert("Credit hours must be between 1 and 4.");
            return;
        }
         messageE1.textContent="Registration Successful.";
         setTimeout(()=> form.reset(),500);
        if(confirm('Do you want to see your Profile info?')){
            localStorage.setItem('profileName', name);
            localStorage.setItem('profileEmail', email);
            localStorage.setItem('profilePhone', phone);
            localStorage.setItem('profileCredits', credits);
        }
    
    });
}
