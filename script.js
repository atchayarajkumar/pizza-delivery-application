function placeOrder() {

    let baseData = document.getElementById("base").value.split("|");
    let sauceData = document.getElementById("sauce").value.split("|");
    let cheeseData = document.getElementById("cheese").value.split("|");

    let baseName = baseData[0];
    let basePrice = parseInt(baseData[1]);

    let sauceName = sauceData[0];
    let saucePrice = parseInt(sauceData[1]);

    let cheeseName = cheeseData[0];
    let cheesePrice = parseInt(cheeseData[1]);

    let totalAmount = basePrice + saucePrice + cheesePrice;
    let deliveryTime = 30;

    document.getElementById("result").innerHTML =
        "<b>Order Confirmed!</b><br><br>" +
        "<b>Order Status:</b> Order Received<br><br>" +
        "<b>Selected Items:</b><br>" +
        "Pizza Base: " + baseName + " - ₹" + basePrice + "<br>" +
        "Sauce: " + sauceName + " - ₹" + saucePrice + "<br>" +
        "Cheese: " + cheeseName + " - ₹" + cheesePrice + "<br><br>" +
        "<b>Total Amount:</b> ₹" + totalAmount + "<br>" +
        "<b>Estimated Delivery Time:</b> " + deliveryTime + " minutes";
}