import {test,expect} from "../../fixtures/ProjectFixtures";

import user from "../../test-data/user.json";

test("Verify Logout User",async({page,HomePage,LoginPage,createNewUser})=>{

    await HomePage.ProjectHomePage();

    await HomePage.SignupLoginPage();
    await LoginPage.singUp(user.firstUser.name,user.firstUser.Email);

    if(await page.getByText("Email Address already exist!").isVisible){
        console.log("Email Already exists,Cannot proceed Further");
    }

    await createNewUser.CreateNewUser(user.firstUser.Password,user.firstUser.FirstName,user.firstUser.LastName,
        user.firstUser.Company,user.firstUser.Address,user.firstUser.State,user.firstUser.City,
        user.firstUser.ZipCode,user.firstUser.MobileNumber
    )

    await expect(page).toHaveURL("https://automationexercise.com/account_created");

    const SuccessMessage = page.getByText("Account Created!");

    await expect(SuccessMessage).toBeVisible();

    await createNewUser.ContinueToHomePage();

    await expect(page.getByText(" Logged in as ")).toBeVisible();

    await LoginPage.LogOut();

    await expect(page).toHaveURL("https://automationexercise.com/login");



})