// heart count function.....


let heartCount = 0;

const heartNumber =document.getElementById('heart-count');

const heartBtns = document.getElementsByClassName('fa-heart');
for(const heartBtn of heartBtns){
    heartBtn.addEventListener('click',function(){
        heartCount++
        heartNumber.innerText = heartCount;
    })
}
