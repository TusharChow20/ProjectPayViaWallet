const checkPin = 1234;

document.getElementById('btn-addMoney').addEventListener('click', function(event){
    event.preventDefault()
    const selectBank = document.getElementById('bank-id').value 
    const selectAccountNum = document.getElementById('bank-account-id').value
    const selectAmount = parseInt(document.getElementById('add-amount-id').value)
    const selectPin = document.getElementById('pin-id').value

    const availableBalance = parseInt(document.getElementById('available-balance').innerText)

    if(selectAccountNum.length ==11 && parseInt(selectPin)==checkPin){
        const newBalance = selectAmount + availableBalance

        document.getElementById('available-balance').innerText = newBalance
    }
    else{
        alert('Please Provide a Valid Account Number or pin')
    }
    
    
})

document.getElementById('btn-cashout').addEventListener('click',function(event){
    event.preventDefault()
    const mainBalance = document.getElementById('available-balance').innerText
    const amountWithdraw=document.getElementById('withdraw-amount-id').value
    const agentAccount= document.getElementById('agent-account-id').value

    const pinNumber = document.getElementById('pin-id').value

    if(agentAccount.length!=11 ){
        
        alert('Account Must Be 11 digit')
        return;
    }
    if(parseInt(pinNumber)== checkPin){
        alert('PIN is wrong.')
        return;
    }
    const newBalance = parseInt(mainBalance) - parseInt(amountWithdraw)
    document.getElementById('available-balance').innerText = newBalance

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