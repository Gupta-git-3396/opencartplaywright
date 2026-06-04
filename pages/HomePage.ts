import { th } from '@faker-js/faker';
import {Page, expect, Locator} from '@playwright/test';

export class HomePage{

    private readonly page:Page;

    //locators
    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly lnkLogin: Locator;
    private readonly txtSearch: Locator;
    private readonly btnSearch: Locator;

    //constructor

    constructor(page:Page){
        this.page=page;
        this.lnkMyAccount = page.locator('(//a[@title="My Account"])[1]');
        this.lnkRegister = page.locator('a:has-text("Resgister")');
        this.lnkLogin = page.locator('a:has-text("Login")');
        this.txtSearch = page.locator('input[placeholder="Search"]');
        this.btnSearch = page.locator('#search button[type="button"]');
    }

    //action method

    //check home page exist

    async isHomePage(){
        let title:string = await this.page.title();
        if(title){
            return true;
        }
        return false;
    }

    //check my account link
    async myAccountLink(){
        try{
            await this.lnkMyAccount.click();
        }
        catch(error){
            console.log(`exception accour when click on 'my account': ${error}`);
            throw error;
        }
    }

    //Click on the login button
    async clickLoginBtn(){
        try{
            await this.lnkLogin.click();
        }
        catch(error){
            console.log(`exception accour when click on 'login': ${error}`);
            throw error;
        }
    }

    //Entre the product name
    async enterProductName(){
        try{
            await this.txtSearch.click();
        }
        catch(error){
            console.log(`exception accour when entre the 'Product Name': ${error}`);
            throw error;
        }
    }

    //Click on the search button
    async clickSearchBtn(){
        try{
            await this.btnSearch.click();
        }
        catch(error){
            console.log(`exception accour when click the 'search btn': ${error}`);
            throw error;
        }
    }

}