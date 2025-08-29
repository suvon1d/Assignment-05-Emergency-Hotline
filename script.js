// common function ....


function getNumber (id){
    const innerTex = document.getElementById(id).innerText;
    const number = parseInt(innerTex);
    return number;
}


function getCount(count,id,button){
    const number =document.getElementById(id);

const btns = document.getElementsByClassName(button);
for(const btn of btns){
    btn.addEventListener('click',function(){
        count++
        number.innerText = count;
    })
}
}

// heart count function..... 'heart-count' 'fa-heart'


let heartCount = getNumber('heart-count');
getCount(heartCount,'heart-count','fa-heart');





// call button function.....

let coins = getNumber('coin-count');

const coinCount = document.getElementById('coin-count');

const callBtns = document.querySelectorAll('.call-btn');

for(const btn of callBtns){
    btn.addEventListener('click',function(e){

        const btnTarget = e.target;
        const cardData = btnTarget.closest('.card');

        const serviceNameBn = cardData.querySelector('.service-name-bn').innerText;
        const serviceNameEn = cardData.querySelector('.service-name-en').innerText;
        const callNumber = cardData.querySelector('.number').innerText;
        const time = new Date().toLocaleTimeString();

        if (coins >= 20){
            alert ('Calling....'+serviceNameEn +' Number:'+callNumber);
            coins = coins-20;
            coinCount.innerText = coins; 
            
            // create call history card

            const element =  document.getElementById('history-card-container');
            const div = document.createElement('div');
            div.innerHTML =`
            <div class="flex justify-between bg-slate-50 mt-4 p-4 rounded-md shadow-md">
                <div class="">
                    <p>${serviceNameBn}</p>
                    <p>${callNumber}</p>
                </div>
                <div>${time}</p></div>
            </div>
            `
            element.appendChild(div);
        }
        else{return alert('Not enough coins to make a call..!!!')}

    })
}





// copy count section..

let copyCount = getNumber('copy-count');
getCount(copyCount,'copy-count','copy-btn');

const copyBtns = document.querySelectorAll('.copy-btn');
for(const btn of copyBtns){
    btn.addEventListener('click',function(e){
        const btnTarget = e.target;
        const cardData = btnTarget.closest('.card');
        const copyNumber = cardData.querySelector('.number').innerText;
        navigator.clipboard.writeText(copyNumber);
        alert ('Number copied :'+copyNumber)
    })
}



// History clear btn function....
const clearBtn = document.getElementById('clear-btn');
clearBtn.addEventListener('click', function(){
    const element =document.getElementById('history-card-container');
    element.innerHTML='';
})