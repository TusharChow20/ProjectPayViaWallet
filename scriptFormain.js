const checkPin = 1234;

//fuction for get value from input feild
function inputHandle(givenId){
    return document.getElementById(givenId).value;
}

// fuction for set the innertext 
function setInnerText(text){
    document.getElementById('available-balance').innerText = text;
}

// function for get inner text 

function innerTextAccess (id){
    return document.getElementById(id).innerText
}

document.getElementById('btn-addMoney').addEventListener('click', function(event){
    event.preventDefault()
    const selectBank = inputHandle('bank-id')
    const selectAccountNum = inputHandle('bank-account-id')
    const selectAmount = parseInt(inputHandle('add-amount-id'))
    const selectPin = inputHandle('pin-id')

    const availableBalance = parseInt(innerTextAccess('available-balance'))

    if(selectAccountNum.length ==11 && parseInt(selectPin)==checkPin){
        const newBalance = selectAmount + availableBalance
        setInnerText(newBalance)
    }
    else{
        alert('Please Provide a Valid Account Number or pin')
    }
    
    
})

document.getElementById('btn-cashout').addEventListener('click',function(event){
    event.preventDefault()
    const mainBalance = innerTextAccess('available-balance')
    const amountWithdraw=inputHandle('withdraw-amount-id')
    const agentAccount= inputHandle('agent-account-id')

    const pinNumber = inputHandle('cashout-pin')

    if(agentAccount.length!=11 ){
        
        alert('Account Must Be 11 digit')
        return;
    }
    if(parseInt(pinNumber) != checkPin){
        alert('PIN is wrong.')
        return;
    }
    const newBalance = parseInt(mainBalance) - parseInt(amountWithdraw)
    setInnerText(newBalance);

})

//toggle

document.getElementById('add-money-section').addEventListener('click',function(event){
    event.preventDefault()
    console.log('getwell')
    document.getElementById('cash-out-form').style.display = "none"
    document.getElementById('add-money-form').style.display ='block'
})

document.getElementById("cashout-section").addEventListener('click',function(event){
    event.preventDefault()
    console.log('getwell')
    document.getElementById('add-money-form').style.display = "none"
    document.getElementById('cash-out-form').style.display ='block'
})