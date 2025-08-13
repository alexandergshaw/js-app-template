$(document).ready(function() {
    $('#fetchData').on('click', function() {
        $.ajax({
            url: '/api/data',
            method: 'GET',
            success: function(response) {
                $('#dataContainer').html('');
                response.forEach(function(item) {
                    $('#dataContainer').append('<div>' + item.name + '</div>');
                });
            },
            error: function(error) {
                console.error('Error fetching data:', error);
                $('#dataContainer').html('<div>Error fetching data. Please try again.</div>');
            }
        });
    });

    $('#submitForm').on('submit', function(event) {
        event.preventDefault();
        const formData = $(this).serialize();
        
        $.ajax({
            url: '/api/submit',
            method: 'POST',
            data: formData,
            success: function(response) {
                $('#responseMessage').text('Data submitted successfully!');
                $('#dataContainer').append('<div>' + response.name + '</div>');
            },
            error: function(error) {
                console.error('Error submitting data:', error);
                $('#responseMessage').text('Error submitting data. Please try again.');
            }
        });
    });
});