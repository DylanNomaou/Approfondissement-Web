document.addEventListener('DOMContentLoaded', function() {
    const usernameInput = document.getElementById('username');
    const feedback = document.getElementById('username-feedback');

    if (!usernameInput) return;

    let timeout = null;

    usernameInput.addEventListener('input', function() {
        const username = this.value.trim();

        clearTimeout(timeout);

        if (username.length < 3) {
            feedback.innerHTML = '';
            usernameInput.classList.remove('is-valid', 'is-invalid');
            return;
        }

        feedback.innerHTML = ' Vérification...';
        feedback.className = 'form-text text-muted';

        timeout = setTimeout(() => {
            checkUsername(username);
        }, 500);
    });

    function checkUsername(username) {
        fetch(`/check-username/?username=${encodeURIComponent(username)}`)
            .then(response => response.json())
            .then(data => {
                if (data.available) {
                    usernameInput.classList.remove('is-invalid');
                    usernameInput.classList.add('is-valid');
                    feedback.innerHTML = '<i class="bi bi-check-circle text-success"></i> ' + data.message;
                    feedback.className = 'form-text text-success';
                } else {
                    usernameInput.classList.remove('is-valid');
                    usernameInput.classList.add('is-invalid');
                    feedback.innerHTML = '<i class="bi bi-x-circle text-danger"></i> ' + data.message;
                    feedback.className = 'form-text text-danger';
                }
            })
            .catch(error => {
                console.error('Erreur:', error);
            });
    }
});