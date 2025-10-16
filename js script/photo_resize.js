function showModal(id, navid) {
    const modal = document.getElementById(id);
    const navv = document.getElementById(navid)
    navv.classList.add('notshow');
    modal.classList.add('show');
}

function closeModal(id, navid) {
    const navv = document.getElementById(navid)
    navv.classList.remove('notshow');
    const modal = document.getElementById(id);
    modal.classList.remove('show');
}

window.onclick = function (event) {
    const modals = document.querySelectorAll('.modal_tch');
    const navv1 = document.querySelector('#navPanel')
    modals.forEach(modal => {
        if (event.target === modal) {
            closeModal(modal.id, navv1.id);
        }
    });
}