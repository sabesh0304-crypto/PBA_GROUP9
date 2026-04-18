$(document).ready(function() {
    $('#btnSubmit').on('click', function() {
        const name = $('#custName').val();
        const phone = $('#custPhone').val();
        const meal = $('#mealSelect').val();
        const quantity = Number($('#qty').val());

    
        if (name === "" || phone === "") {
            alert("Name and Phone Number cannot be empty!");
            return;
        }
        if (quantity <= 0) {
            alert("Quantity must be more than 0!");
            return;
        }

        
        let price = 0;
        if (meal === "Lean") { price = 18; }
        else if (meal === "Vegan") { price = 15; }
        else if (meal === "Keto") { price = 22; }
        else {
            alert("Please select a meal!");
            return;
        }

        
        const subtotal = price * quantity;
        const discount = subtotal > 50 ? subtotal * 0.05 : 0; // 5% discount if > RM 50
        const packaging = 2.50; // Flat packaging charge
        const finalPayment = (subtotal - discount) + packaging;

       
        let res = `
            <p><strong>Customer:</strong> ${name}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Subtotal:</strong> RM ${subtotal.toFixed(2)}</p>
            <p><strong>Discount:</strong> -RM ${discount.toFixed(2)}</p>
            <p><strong>Packaging:</strong> RM ${packaging.toFixed(2)}</p>
            <hr>
            <h5 class="fw-bold">Final Total: RM ${finalPayment.toFixed(2)}</h5>
        `;

        $('#displayResult').html(res);
        $('#outputArea').slideDown(); 
    });
});