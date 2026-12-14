import{test,expect} from "../../fixtures/ProjectFixtures";

import user from "../../test-data/user.json";

test("Place Order: Register while Checkout",async({page,HomePage,ProductsPage,CartPage,LoginPage,
    createNewUser,paymentPage})=>{

    await HomePage.ProjectHomePage();
    await HomePage.ProductsPage();

    //Add products to cart
    await ProductsPage.addProduct(1);

    // Verify that cart page is displayed
    await ProductsPage.viewCart();
    await expect(page).toHaveURL("https://automationexercise.com/view_cart");
    await expect(page.locator(".table-responsive")).toBeVisible();

    //Click Proceed To Checkout
    await CartPage.ProceedToCheckout();
    await CartPage.ClickRegisterLogin();

    //Fill all details in Signup and create account
    await LoginPage.singUp(user.SecondUser.name,user.SecondUser.Email);

    //Fill all details in Signup and create account
    await createNewUser.CreateNewUser(user.SecondUser.Password,user.SecondUser.FirstName,user.SecondUser.LastName
       , user.SecondUser.Company,user.SecondUser.Address,user.SecondUser.State,user.SecondUser.City,
       user.SecondUser.ZipCode,user.SecondUser.MobileNumber
    )
   

    await expect(page.getByText("Account Created!")).toBeVisible();

    await CartPage.ClickOnContinue();

    await HomePage.ClickOnCart();

    await CartPage.ProceedToCheckout();

    await expect(page).toHaveURL("https://automationexercise.com/checkout");

    //Verify Address Details and Review Your Order

   /* await CartPage.DeliveryAdress(user.SecondUser.FirstName,user.SecondUser.Address,
        user.SecondUser.City,user.SecondUser.State,user.SecondUser.ZipCode,"India",user.SecondUser.MobileNumber);
*/
    await CartPage.verifyRow(1,"Blue Top","Rs. 500","1","Rs. 500");

    await CartPage.PlaceOrderClick();

    await expect(page).toHaveURL("https://automationexercise.com/payment");

    await paymentPage.PaymentDetails("Samm A","41111111111111","123","12","2028");

    await expect(page.getByText("Your order has been placed successfully!")).toBeVisible();

    

})