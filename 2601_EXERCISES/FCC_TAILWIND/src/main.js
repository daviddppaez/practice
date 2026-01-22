const myDarkMode = document.getElementById('darkmode');

myDarkMode.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
});