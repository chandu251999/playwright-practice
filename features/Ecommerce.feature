Feature: Ecommerce Application Testing

@Regression
Scenario: Place Order
Given Login to application using username "prakash.chandana3@gmail.com" and password "GilliNata@123"
When Search the productname "ZARA COAT 4" and add to cart
And Navigate to cart
And Navigate to checkout
And Place order by searching "ind" and selecting country "India"
And Fetch orderId from Thank you order
And Navigate to Orders Page and View specific orderID
Then Validate orderID in Order Summary Page