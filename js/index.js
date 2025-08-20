
document.getElementById('open_nav').addEventListener('click', () => {
  document.getElementById('open_nav').classList.add('hidden')
  document.getElementById('close_nav').classList.remove('hidden')
  document.getElementById('nav_lists').classList.remove('hidden')
})

document.getElementById('close_nav').addEventListener('click', () => {
  document.getElementById('close_nav').classList.add('hidden')
  document.getElementById('open_nav').classList.remove('hidden')
  document.getElementById('nav_lists').classList.add('hidden')
})


// toggle
document.querySelector('#history_content').addEventListener('click', () => {
  setToogle('history')
  const history = document.querySelector('#history')
  const donate = document.querySelector('#donate')
  const historyBtn = document.querySelector('#history_content')
  const donateBtn = document.querySelector('#donation_content')
  history.classList.remove('hidden')
  donate.classList.add('hidden')

  historyBtn.classList.add('bg-[#1A685B]')
  historyBtn.classList.remove('bg-slate-400')
  donateBtn.classList.remove('bg-[#1A685B]')
  donateBtn.classList.add('bg-slate-400')
})

document.querySelector('#donation_content').addEventListener('click', () => {
  setToogle('donate')
  const history = document.querySelector('#history')
  const donate = document.querySelector('#donate')
  const historyBtn = document.querySelector('#history_content')
  const donateBtn = document.querySelector('#donation_content')
  donate.classList.remove('hidden')
  history.classList.add('hidden')
  historyBtn.classList.remove('bg-[#1A685B]')
  historyBtn.classList.add('bg-slate-400')
  donateBtn.classList.add('bg-[#1A685B]')
  donateBtn.classList.remove('bg-slate-400')

})

// modal
document.querySelectorAll(".open").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector("#modal_container").classList.add("show");
  });
});



document.querySelector("#close").addEventListener("click", () => {
  document.querySelector("#modal_container").classList.remove('show')
  document.getElementById('add_money').value = ''
});


// add balance
document.querySelector("#add_balance_btn").addEventListener("click", () => {
  document.querySelector("#modal_container").classList.remove('show')

  const inputValue = getInputValue('#add_money')

  if (inputValue < 0) {
    const p = document.querySelector('#innertext')
    p.innerText = 'Invalid Input'
    document.querySelector('#error_container').classList.add('show')
    setTimeout(() => {
      document.querySelector('#error_container').classList.remove('show')
    }, 1500);
    document.querySelector('#add_money').value = "";
    return
  }

  const oldBalance = parseFloat(getElement('#balance').innerText)
  const totalBalance = oldBalance + inputValue

  setBalance(totalBalance)
  const balanceElement = getElement('#balance').innerText = getBalance()
  //  from reset
  document.querySelector('#add_money').value = "";

});

// add money input live validation
document.querySelector('#add_money').addEventListener('input', () => {
  const addMoney = parseFloat(document.querySelector('#add_money').value)
  if (!addMoney) {
    const submitBtn = document.querySelector("#add_balance_btn")
    submitBtn.setAttribute('disabled', 'true')
    submitBtn.classList.add('bg-slate-300', 'cursor-not-allowed')
    submitBtn.classList.remove('bg-[#1A685B]' , 'cursor-pointer')
    

  } else {
    const submitBtn = document.querySelector("#add_balance_btn")
    submitBtn.removeAttribute('disabled', 'true')
    submitBtn.classList.remove('bg-slate-300', 'cursor-not-allowed')
    submitBtn.classList.add('bg-[#1A685B]' , 'cursor-pointer')
  }
})


let currentDonationTerget = null 
// donate modal
document.querySelectorAll(".openDonateModal").forEach(button => {
  button.addEventListener("click", () => {
    currentDonationTerget = button.getAttribute('data-id'); 
    document.querySelector("#donate_modal_container").classList.add('show')
})
});


document.querySelector("#donate_close_modal").addEventListener("click", () => {
  document.querySelector("#donate_modal_container").classList.remove('show')
});


// donate amount get
document.querySelector("#donate_complete_btn").addEventListener("click", () => {
  const amount = parseFloat(document.querySelector("#donate_amount").value);
  document.querySelector("#donate_modal_container").classList.remove('show')
  const balance = document.querySelector('#balance')
  
  // validatin
  if (amount > balance.innerText) {
    const p = document.querySelector('#innertext')
    p.innerText = 'Out of balance'
    document.querySelector('#error_container').classList.add('show')
    setTimeout(() => {
      document.querySelector('#error_container').classList.remove('show')
    }, 1500);
    document.querySelector('#donate_amount').value = "";
    return
  }

  if (amount < 0) {
    const p = document.querySelector('#innertext')
    p.innerText = 'Invalid Input'
    document.querySelector('#error_container').classList.add('show')
    setTimeout(() => {
      document.querySelector('#error_container').classList.remove('show')
    }, 1500);
    document.querySelector('#donate_amount').value = "";
    return
  }

  
  if (currentDonationTerget && amount) {

    // main balance update
    const updatedBalance = balance.innerText - amount
    setBalance(updatedBalance)
    balance.innerText = getBalance()

    // donation money update
    const elem = document.getElementById(currentDonationTerget);
    const current = parseFloat(elem.innerText)
    const totalDonations = current + amount; 

    // local Storage set
    setDonations(currentDonationTerget, totalDonations)
    
    // local storage get
    const getValue = getDonations()
    const find = getValue.find(td=> td.name === currentDonationTerget)

    elem.innerText = find?.totalDonations

   // set to the localStorage
    const historyHeading = currentDonationTerget.replace(/-/g, ' ')
    let time = new Date().toLocaleDateString()
    const historyObj = {id: crypto.randomUUID(),time,amount,historyHeading}
    setHistory(historyObj)

    // history get & element create
    const container = document.querySelector('#history_container')
    const allHistory = getHistory()
  
    const div = document.createElement('div')
    div.classList.add('shadow-xl', 'rounded-lg', 'p-10', 'lg:w-[800px]',
      'w-[400px]', 'text-center', 'relative')
    div.setAttribute('data-id', historyObj.id)

    div.innerHTML = `
    <button class='absolute top-2 right-4 bg-black px-4 py-1 text-white rounded-lg cursor-pointer'>x</button>
    <h2 class='lg:text-3xl text-xl font-bold'>Dodated At ${historyHeading}</h2>
    <div class='flex items-center gap-10 justify-center mt-4'>
    <p class='text-xl font-bold'>Amount- <span class='text-[#1A685B]'>${amount}</span> Taka</p>
    <p class='bg-[#1A685B] px-4 py-2 text-white'>${time}</p>
    
    </div>

    `
    container.appendChild(div)
    
   } 
  document.querySelector('#donate_amount').value = ''
  document.getElementById('not_available').classList.add('hidden')
});

// donated input live validation
document.querySelector('#donate_amount').addEventListener('input', () => {
  const donteAmount = parseFloat(document.querySelector('#donate_amount').value)
  if (!donteAmount) {
    const submitBtn = document.querySelector("#donate_complete_btn")
    submitBtn.setAttribute('disabled', 'true')
    submitBtn.classList.add('bg-slate-300', 'cursor-not-allowed')
    submitBtn.classList.remove('bg-[#1A685B]' , 'cursor-pointer')
    

  } else {
    const submitBtn = document.querySelector("#donate_complete_btn")
    submitBtn.removeAttribute('disabled', 'true')
    submitBtn.classList.remove('bg-slate-300', 'cursor-not-allowed')
    submitBtn.classList.add('bg-[#1A685B]' , 'cursor-pointer')
  }
})


// delete click handelar
document.querySelector('#history_container').addEventListener('click', (event) => {
  if (event.target.tagName === 'BUTTON' && event.target.innerText === 'x') {
    const historyCard = event.target.closest('[data-id]');
    const id = historyCard.dataset.id;

    historyCard.remove();

    // remove from local Storage
    deleteHistory(id);

    const history = getHistory();
    if (history.length === 0) {
      document.getElementById('not_available').classList.remove('hidden')
    }
  }
});



// reload eventHandelar
window.addEventListener('DOMContentLoaded', () => {
  getElement('#balance').innerText = getBalance()
  const oldDonations = getDonations()
  oldDonations.forEach(td => {
    document.getElementById(td.name).innerText = td.totalDonations
  })

  const toggle = getToogle()
  if (toggle === 'history') {
    const history = document.querySelector('#history')
  const donate = document.querySelector('#donate')
  const historyBtn = document.querySelector('#history_content')
  const donateBtn = document.querySelector('#donation_content')
  history.classList.remove('hidden')
  donate.classList.add('hidden')

  historyBtn.classList.add('bg-[#1A685B]')
  historyBtn.classList.remove('bg-slate-400')
  donateBtn.classList.remove('bg-[#1A685B]')
  donateBtn.classList.add('bg-slate-400')
  } else {
    const history = document.querySelector('#history')
    const donate = document.querySelector('#donate')
    const historyBtn = document.querySelector('#history_content')
    const donateBtn = document.querySelector('#donation_content')
    donate.classList.remove('hidden')
    history.classList.add('hidden')
    historyBtn.classList.remove('bg-[#1A685B]')
    historyBtn.classList.add('bg-slate-400')
    donateBtn.classList.add('bg-[#1A685B]')
    donateBtn.classList.remove('bg-slate-400')
  }

  const container = document.querySelector('#history_container')
  const allHistory = getHistory()
  if (allHistory.length === 0) {
    return document.getElementById('not_available').classList.remove('hidden')
  }
    for (item of allHistory) {
      const div = document.createElement('div')
      div.classList.add('shadow-2xl', 'rounded-lg', 'p-10', 'lg:w-[800px]',
      'w-[400px]',  'text-center', 'relative')
      div.innerHTML = `
    <button class='absolute top-2 right-4 bg-black px-4 py-1 text-white rounded-lg cursor-pointer'>x</button>
    <h2 class='lg:text-3xl text-xl font-bold'>Dodated At ${item.historyHeading}</h2>
    <h2 class='lg:text-3xl text-xl font-bold'>Dodated At ${item.historyHeading}</h2>
    <div class='flex items-center gap-10 justify-center mt-4'>
    <p class='text-xl font-bold'>Amount- <span class='text-[#1A685B]'>${item.amount}</span> Taka</p>
    <p class='bg-[#1A685B] px-4 py-2 text-white'>${item.time}</p>
    
    </div>

    `
    container.appendChild(div)
  }
  document.getElementById('not_available').classList.add('hidden')
})


