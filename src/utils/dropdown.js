export const toggleDropdownFlip = (event) => {
    const dropdown = event.currentTarget.parentElement;
    dropdown.classList.toggle('active');
    const panel = dropdown.querySelector('.panel');
    if (panel) {
        if (panel.style.display === 'block') {
            panel.style.display = 'none';
        } else {
            panel.style.display = 'block';
        }
    }
};