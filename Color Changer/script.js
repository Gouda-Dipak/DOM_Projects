const colors = document.querySelectorAll('.button');
const body = document.querySelector('body');

// console.log(colors);

colors.forEach((color) => {
    // console.log(color);

    color.addEventListener('click', (e) => {
        // console.log(e.target.id);

        if (e.target.id === 'grey' || e.target.id === 'blue' || e.target.id === 'black') {
            body.style.color = 'white';
        }
        else {
            body.style.color = 'black';
        }
        body.style.backgroundColor = e.target.id;
    });

});