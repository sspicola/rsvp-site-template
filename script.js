document.getElementById('rsvpForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        attending: document.querySelector('input[name="attending"]:checked').value,
        guestCount: parseInt(document.getElementById('guestCount').value),
        submittedAt: new Date().toISOString()
    };

    try {
        const response = await fetch('/api/rsvp', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            // Hide form and section title, show success message
            document.querySelector('.section-title').classList.add('hidden');
            document.getElementById('rsvpForm').classList.add('hidden');
            document.getElementById('successMessage').classList.remove('hidden');

            // Scroll to success message smoothly
            document.getElementById('successMessage').scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            alert('There was an error submitting your RSVP. Please try again.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('There was an error submitting your RSVP. Please try again.');
    }
});
