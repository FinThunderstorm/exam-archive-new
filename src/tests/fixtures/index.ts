import { test as base, type Page } from '@playwright/test'
import { CourseList } from './courseList'
import { FileList } from './fileList'
import { getAuthCookies, setAuthentication } from '../utils'
import { UserMembership, UserRole } from '@lib/types'

type Fixtures = {
  courseList: CourseList
  fileList: FileList
  noActiveMembershipPage: Page
  kayttajaPage: Page
  tenttiarkistovirkailijaPage: Page
  jasenvirkailijaPage: Page
  virkailijaPage: Page
  yllapitajaPage: Page
}

export const test = base.extend<Fixtures>({
  courseList: async ({ page }, use) => {
    const courseList = new CourseList(page)
    await use(courseList)
  },
  fileList: async ({ page }, use) => {
    const fileList = new FileList(page)
    await use(fileList)
  },
  // biome-ignore lint/correctness/noEmptyPattern: Playwright requires object destructuring here
  storageState: async ({}, use) => {
    await use({ cookies: await getAuthCookies(), origins: [] })
  },
  noActiveMembershipPage: async ({ page, context }, use) => {
    await setAuthentication(context, UserRole.Kayttaja, UserMembership.EiJasen)
    await use(page)
  },
  kayttajaPage: async ({ page, context }, use) => {
    await setAuthentication(context, UserRole.Kayttaja)
    await use(page)
  },
  tenttiarkistovirkailijaPage: async ({ page, context }, use) => {
    await setAuthentication(context, UserRole.Tenttiarkistovirkailija)
    await use(page)
  },
  jasenvirkailijaPage: async ({ page, context }, use) => {
    await setAuthentication(context, UserRole.Jasenvirkailija)
    await use(page)
  },
  virkailijaPage: async ({ page, context }, use) => {
    await setAuthentication(context, UserRole.Virkailija)
    await use(page)
  },
  yllapitajaPage: async ({ page, context }, use) => {
    await setAuthentication(context, UserRole.Yllapitaja)
    await use(page)
  }
})
