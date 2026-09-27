import { Given } from '@wdio/cucumber-framework'
import PreviewDemo from '../pages/PreviewDemo'

Given('I am in the Preview Demo page', async () => {
	await PreviewDemo.verifyPreviewDemoIsDisplayed()
	await browser.relaunchActiveApp()
	await browser.pause(20000)
})
