import { expect } from '@playwright/test'

import { test } from '../../testWithCoverage'
import { extractXMPInBrowser } from './extractXMP'

const matrix = [
  '01.jpg',
  '02.jpg',
  '03.jpg',
  '04.jpg',
  '05.jpg',
  '06.jpg',
  '07.jpg',
  '08.jpg',
  '09.jpg',
  '10.jpg',
  'pisa-4k.jpg',
  'spruit_sunrise_4k.jpg',
  'abandoned_bakery_16k.jpg'
]

for (const testFile of matrix) {
  test(`extracts xmp from ${testFile}`, async ({ page }) => {
    await page.goto('/tests/testbed.html', { waitUntil: 'networkidle' })

    const script = page.getByTestId('script')
    await expect(script).toBeAttached()

    const result = await page.evaluate(extractXMPInBrowser, `files/${testFile}`)

    expect(result).not.toBeUndefined()
    expect(JSON.stringify(result)).toMatchSnapshot()
  })
}

test('returns on an unterminated x:xmpmeta tag instead of looping forever', async ({ page }) => {
  await page.goto('/tests/testbed.html', { waitUntil: 'networkidle' })

  const script = page.getByTestId('script')
  await expect(script).toBeAttached()

  // An opening tag with no matching "x:xmpmeta>" closing tag. Before the fix the
  // scan never advanced and extractXMP never returned, hanging this evaluate call.
  const bytes = Array.from(new TextEncoder().encode('<x:xmpmeta'))
  const result = await page.evaluate(extractXMPInBrowser, bytes)

  expect(result).toBeUndefined()
})
