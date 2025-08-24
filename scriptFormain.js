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

//add money terms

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

//cashout terms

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

// transfer money terms 
document.getElementById('btn-money-transfer').addEventListener('click',function (event){
    event.preventDefault()
    const availableBalance = innerTextAccess('available-balance')
    const agentAccount= inputHandle('account-number-id')
    const pinNumber = inputHandle('pin-for-pay')
    if(agentAccount.length!=11 ){
        
        alert('Account Must Be 11 digit')
        return;
    }
    if(parseInt(pinNumber) != checkPin){
        alert('PIN is wrong.')
        return;
    }
    const newBalance = parseInt(availableBalance) - parseInt(inputHandle('transfer-amount-id'))

    setInnerText(newBalance)
})

//pay bill
document.getElementById('btn-pay-money').addEventListener('click',function (event){
    event.preventDefault()
    const availableBalance = innerTextAccess('available-balance')
    const agentAccount= inputHandle('bank-id-pay')
    const pinNumber = inputHandle('pay-pin')
    if(agentAccount.length!=11 ){
        
        alert('Account Must Be 11 digit')
        return;
    }
    if(parseInt(pinNumber) != checkPin){
        alert('PIN is wrong.')
        return;
    }
    const newBalance = parseInt(availableBalance) - parseInt(inputHandle('pay-amount'))

    setInnerText(newBalance)
})

//logout button 

document.getElementById('btn-log-out').addEventListener('click',function(event){
    event.preventDefault()
    window.location.href="./index.html"
})

//toggle

function forToggle(id){
    const forms = document.getElementsByClassName('formDiv')
    for (const form of forms){
        form.style.display = 'none'
    }
    document.getElementById(id).style.display = 'block'
}

function forButtonCOlor(id){
    const fromBtns = document.getElementsByClassName('btnForForm')
    for (const btn of fromBtns){
        btn.classList.remove("border-[#0874f2]", "bg-[#c5cbd4ea]")
        btn.classList.add("border-gray-400")

    }
    document.getElementById(id).classList.remove("border-gray-400")
    document.getElementById(id).classList.add("border-[#0874f2]", "bg-[#c5cbd4ea]")
}

document.getElementById('add-money-section').addEventListener('click',function(event){
    forToggle('add-money-form');

    forButtonCOlor('add-money-section')
})

document.getElementById("cashout-section").addEventListener('click',function(event){
    forToggle('cash-out-form')
    forButtonCOlor('cashout-section')
})
// transfer money 
document.getElementById('btn-transfer-money').addEventListener('click',function(){
    forToggle('transfer-money')
    forButtonCOlor('btn-transfer-money')
})

//add money
document.getElementById('btn-get-bonus').addEventListener('click',function(){
    forToggle('get-bonus')
    forButtonCOlor('btn-get-bonus')
})
//pay-bill toggle
document.getElementById('btn-pay-bill').addEventListener('click',function(event){
    forToggle('pay-bill')
    forButtonCOlor('btn-pay-bill')
})

// transactions toggle 
document.getElementById('btn-transaction').addEventListener('click',function(event){
    // forToggle('pay-bill')
    forButtonCOlor('btn-transaction')
})

