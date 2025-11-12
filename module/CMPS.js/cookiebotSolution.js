const { KNOWNCMPS } = require("../helpers/KNOWNCMPS");
const { xPathSelector } = require("../helpers/utils");

const cookiebotSolution = async (page) => {
  try {
    let found = false;
    found = await page.evaluate(() => {
      const btn = document.querySelector("#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll");
      if (btn) {
        btn.click();
        return true;
      }
      return false;
    });
    if (!found) {
      const selector = '//*[@id="CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll"]';
      found = await xPathSelector(page, selector);
    }
    return found ? KNOWNCMPS.cookiebot : false;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.log(KNOWNCMPS.cookiebot, error);
    return false;
  }
};
exports.cookiebotSolution = cookiebotSolution;
