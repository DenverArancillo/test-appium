import { Given } from '@wdio/cucumber-framework'
import Header from '../pages/Header'
import ProductsPage from '../pages/ProductsPage'

Given('I open the app and land on the Products page', async function () {
	const header = new Header()
	const productsPage = new ProductsPage()

	await header.verifyAppHeaderElements()
	await productsPage.verifyProductsPageElements()
})
