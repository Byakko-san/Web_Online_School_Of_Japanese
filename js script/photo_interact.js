function showModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add('show');
}

function closeModal(id) {
    const modal = document.getElementById(id);
    modal.classList.remove('show');
}

window.onclick = function (event) {
    const modals = document.querySelectorAll('.modal_tch');
    modals.forEach(modal => {
        if (event.target === modal) {
            closeModal(modal.id);
        }
    });
}