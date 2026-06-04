import {Page, expect, Locator} from '@playwright/test';

export class ResgisterPage{
    private readonly page : Page;

    //locators
        private readonly txtFirstName: Locator;
        private readonly txtLastName: Locator;
        private readonly txtEmail: Locator;
        private readonly txtTelephone: Locator;
        private readonly txtPassword: Locator;
        private readonly txtConfirmPassword: Locator;
        private readonly chkdPolicy: Locator;
        private readonly btnContinue: Locator;
        private readonly msgConfirmation: Locator;


    //constructor

    constructor(page:Page){
        this.page=page;
        this.txtFirstName = page.locator('#input-firstname');
        this.txtLastName = page.locator('#input-lastname');
        this.txtEmail = page.locator('#input-email');
        this.txtTelephone = page.locator('#input-telephone');
        this.txtPassword = page.locator('#input-password');
        this.txtConfirmPassword = page.locator('#input-confirm');
        this.chkdPolicy = page.locator('input[name="agree"]');
        this.btnContinue = page.locator('input[value="Continue"]');
        this.msgConfirmation = page.locator('h1:has-text("Your Account Has Been Created!")');
    }   

    /**
     * Sets the first name in the registration form
     * @param fname - First name to enter
     */
    async setFirstName(fname:string): Promise<void>{
        await this.txtFirstName.fill(fname);
    }

    /**
     * Sets the first name in the registration form
     * @param fname - First name to enter
     */
    async setLastName(lname:string): Promise<void>{
        await this.txtLastName.fill(lname);
    }

        /**
     * Sets the email in the registration form
     * @param email - Email to enter
     */
    async setEmail(email: string): Promise<void> {
        await this.txtEmail.fill(email);
    }

    /**
     * Sets the telephone number in the registration form
     * @param tel - Telephone number to enter
     */
    async setTelephone(tel: string): Promise<void> {
        await this.txtTelephone.fill(tel);
    }

    /**
     * Sets the password in the registration form
     * @param pwd - Password to enter
     */
    async setPassword(pwd: string): Promise<void> {
        await this.txtPassword.fill(pwd);
    }

    /**
     * Sets the confirm password in the registration form
     * @param pwd - Password to confirm
     */
    async setConfirmPassword(pwd: string): Promise<void> {
        await this.txtConfirmPassword.fill(pwd);
    }


    //action method
    
}