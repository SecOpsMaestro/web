document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    console.log('--- CREDENTIALS CAPTURED ---');
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('---------------------------');

    alert('Login simulation complete. Redirecting to official careers page...');

    // Slight delay to allow the user to see the "capture" in console if they have it open
    setTimeout(() => {
        window.location.href = 'https://app.eightfold.ai/careers';
    }, 1000);
});
