// login button 

document.getElementById('btn-login').addEventListener('click', function(event){
    event.preventDefault()
    const mobileNumber = '00001111222'
    const pinNumber ='1234'
    const mobileNumValue = document.getElementById("mobile-number").value
    const pinNumberValue = document.getElementById("pin-number").value

    if(mobileNumValue === mobileNumber && pinNumberValue===pinNumber){
        window.location.href="./main.html"
    }
    else{
        alert('Invalid ID or Pass')
    }
})