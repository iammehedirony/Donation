const getBalance = () => {
  const balance = localStorage.getItem('balance')
  if (balance) {
    return JSON.parse(balance)
  }
  return 0;
}

const setBalance = (balance) => {
  localStorage.setItem('balance', JSON.stringify(balance))
}


// donation details
const getDonations = () => {
  const items = localStorage.getItem('donations')
  if (items) {
    return JSON.parse(items)
  }

  return []
}


const setDonations = (name, totalDonations) => {
  const oldDonations = getDonations()
  const isExitsIndex = oldDonations.findIndex(pb => pb.name === name)
  if (isExitsIndex !== -1) {
    oldDonations[isExitsIndex].totalDonations = totalDonations
  }
  else {
    const publicObj = {name: name, totalDonations}
    oldDonations.push(publicObj)
  }

  localStorage.setItem('donations', JSON.stringify(oldDonations))
  
}


// toggle state
const getToogle = () => {
  const state = localStorage.getItem('toggle')
  if (state) {
    return JSON.parse(state)
  }
  return 'donate'
}
const setToogle = (state) => {
  localStorage.setItem('toggle', JSON.stringify(state))
}

// history
const getHistory = () => {
  const historys = localStorage.getItem('history')
  if (historys) {
    return JSON.parse(historys)
  }
  return []
}

const setHistory = (history) => {
  const oldHistorys = getHistory()
  oldHistorys.push(history)
  localStorage.setItem('history', JSON.stringify(oldHistorys))
}

const deleteHistory =(id)=> {
  const allHistory = getHistory();
  const filtered = allHistory.filter(item => item.id !== id);
  localStorage.setItem('history', JSON.stringify(filtered));
}

