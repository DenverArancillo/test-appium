import { type Metadata } from 'multiple-cucumber-html-reporter'

export interface SelectorMap {
	[key: string]: {
		android?: string
		ios?: string
		default?: string
	}
}

export interface ExpandedCapabilities extends WebdriverIO.Capabilities {
	'cjson:metadata'?: Metadata
}

export type DeviceTypes = 'android' | 'ios' | 'default'
