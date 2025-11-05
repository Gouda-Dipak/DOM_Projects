const time = document.querySelector('div');

setInterval(function(){
    let date = new Date();
    time.innerHTML = date.toLocaleTimeString();
}, 1000);
