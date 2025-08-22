// login button 

document.getElementById('btn-login').addEventListener('click', function(event){
    const mobileNumber = '01575050605'
    const pinNumber ='1234'
    const mobileNumValue = document.getElementById("mobile-number").value
    const pinNumberValue = document.getElementById("pin-number").value

    if(mobileNumValue === mobileNumber && pinNumberValue===pinNumber){
        window.location.href="./main.html"
    }
    else{
        console.log('unsuccess')
    }
})