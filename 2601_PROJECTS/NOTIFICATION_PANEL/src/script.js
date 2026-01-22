console.log('Bienvenido al Proyecto de Notificaciones');

const markAll = document.querySelector('#mark-all');
const notRead = document.querySelectorAll('.myNotiInfo');
const notReadCheck = document.querySelectorAll('span.myNotiView');

notRead.forEach(i => {
    let removeCheck = i.querySelector('span.myNotiView');
    i.addEventListener('click', () => {
        i.classList.remove('myNotiInfo');
        i.classList.add('myNotiInfoChecked');
        refreshCounter();
        if(removeCheck) {
            removeCheck.remove();
        }   
    });
});

markAll.addEventListener('click', () => {
    notRead.forEach(i => {
        i.classList.remove('myNotiInfo');
        i.classList.add('myNotiInfoChecked');
    });
    notReadCheck.forEach(i => {
        i.remove();
    });
    refreshCounter();
});

function refreshCounter() {
    let infoCounter = document.querySelector('#noti-counter');
    let counter = 0;
    notRead.forEach(i => {
        if (i.classList.contains('myNotiInfo')) {
            counter++;
        } ;
    });
    infoCounter.textContent = counter;
};