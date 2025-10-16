document.getElementById('applicationForm').addEventListener('submit', function(event) {
	event.preventDefault(); 
	
	const toast = document.getElementById('toastMessage');
	toast.classList.add('show');
	
	setTimeout(() => {
	  toast.classList.remove('show');
	}, 3000);

	this.reset();
});