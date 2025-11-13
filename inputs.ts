function getInfo(){
    // console.log("get info function called");
    const nameInput = document.getElementById('username') as HTMLInputElement
    const emailInput = document.getElementById('useremail') as HTMLInputElement
    const ageInput = document.getElementById('userage') as HTMLInputElement
    console.log(nameInput.value);
    console.log(emailInput.value);
    console.log(ageInput.value);
}