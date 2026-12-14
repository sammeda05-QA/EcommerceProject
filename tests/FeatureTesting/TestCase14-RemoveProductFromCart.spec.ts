import {test,expect} from "../../fixtures/ProjectFixtures";
import { cartPage } from "../../pages/CartPage";

test("Remove Products From Cart",async({page,HomePage,LoginPage,ProductsPage,CartPage})=>{

//Add products to cart

await HomePage.ProjectHomePage();
await HomePage.ProductsPage();

await ProductsPage.viewProductByID(2);
await ProductsPage.AddProductToCart();
await ProductsPage.viewCart();

//Verify that cart page is displayed
await expect(page).toHaveURL("https://automationexercise.com/view_cart");

// /Click 'X' button corresponding to particular product

await CartPage.RemoveFromCart();

await expect(page.getByText("Cart is empty!")).toBeVisible();







})